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
      "p": "**Hidden layer:** his son **Dario** arrives late, distracted, humming a song he's writing for his cousin Taela. He's Choir, but keep that quiet until the wedding: Insight DC 20, only if a player asks, one try each. Telling Vell (with proof) makes him an ally against the Choir."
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
 },
 {
  "id": "s4",
  "n": 4,
  "title": "Session 4 — Salvage, Squigs and Sin",
  "date": "2026-12-08",
  "pdf": "session-4-salvage-squigs-and-sin.pdf",
  "sub": "GM cheat sheet · Tue 8 Dec, 7–10 PM · Party: Antonio Sopranius (Bard 6, Whispers), Garrus Rook (Eldritch Knight 6) + Captain Talia + cousins Gaius, Silvian, Paulie (GM-run) · Prisoner: Dask · Ship: *Reckoner's Due*, first berth, crippled · 1 gp = 10 Thrones (₮)",
  "goals": [
   "Morning in the first berth: Talia's news, Oskar's writ, start the Strand clock",
   "Free roam: shops, NPCs, random events (tick Strand's clock per stop)",
   "Strip the Saint Ossian's Lament: Nix, the tour pod, the drive, the Navigator's chamber",
   "Bring Ironjaw her son's message",
   "Fight night at the Pit: Rokky vs. Drakka, betting, the 10-fight ladder"
  ],
  "sections": [
   {
    "id": "0-read-this-first",
    "title": "0 · Read this first",
    "blocks": [
     {
      "h": "Where we are (from the Session 3 log)"
     },
     {
      "ul": [
       "Landed at **Footfall** (the station on the planet **Mortis Anchor**). The *Reckoner's Due* sits in **Docking Port One**, free, because the dock thinks Antonio is an Inquisitor.",
       "**Ironjaw's job is accepted in spirit, not started:** strip the *Saint Ossian's Lament* for a drive, before House Strand does. Pay: **free repairs + a free month's berth**. Garrus gave his word to look for her son in the logs.",
       "**Dask** is gagged in the cargo bay, Paulie on guard. Venn offered 500₮.",
       "Money: Garrus **1,600₮**, Antonio **1,500₮**. Repairs if they pay: **6,000–8,000₮**.",
       "Antonio carries the forged **Rosette** in his badge wallet. Ironjaw knows it's fake. Oskar and Venn believe it. **Word is spreading** (see §6D).",
       "Talia went to ask what became of the original Warrant holder. She comes back tonight (§1)."
      ]
     },
     {
      "h": "Tonight's shape (they'll wander; that's fine)"
     },
     {
      "table": [
       [
        "Time",
        "What"
       ],
       [
        "0:00–0:15",
        "§1 Morning in the first berth: Talia's news, Oskar with the writ, the **Strand clock** starts"
       ],
       [
        "0:15–1:15",
        "§5–6 Free roam: shopping, NPCs, random events. Every stop ticks the Strand clock."
       ],
       [
        "1:15–2:30",
        "§2 **The *Saint Ossian's Lament*** (the big one)"
       ],
       [
        "2:30–3:00",
        "§3 **Fight night at the Pit** (9th bell): Rokky vs. Drakka, betting, the 10-fight ladder. If they go here first, run it first."
       ]
      ]
     },
     {
      "p": "If they go to the Pit first and the yacht last, that works too: the Strand clock just runs hotter."
     },
     {
      "h": "The six open quests (all in the app's Quest log)"
     },
     {
      "table": [
       [
        "Quest",
        "Tonight",
        "§"
       ],
       [
        "Strip the *Saint Ossian's Lament* (Ironjaw)",
        "The main event. Fully keyed below.",
        "2"
       ],
       [
        "Mother Sabine's missing flock (MAIN)",
        "Dangle; run if they go to the Shrine",
        "4A"
       ],
       [
        "Read the Codebook's verses",
        "The *Lament* gives the next piece",
        "4B"
       ],
       [
        "Decide Dask's fate",
        "Four buyers now, one of them an Ork influencer",
        "4C"
       ],
       [
        "Get the *Reckoner's Due* flying",
        "Solved by the *Lament*, the Pit's purse, or both",
        "4D"
       ],
       [
        "The Ashgrave debt",
        "Venn wants a meeting. The Ledgerers have a new payment plan.",
        "4E"
       ]
      ]
     },
     {
      "p": "New tonight (not in the app's quest log yet): **Fight night at the Pit** (§3)."
     },
     {
      "h": "Clocks"
     },
     {
      "p": "**Strand's race 0/4** (new, §1) · Ledgerer debt 0/8 · Footfall **Heat 0/6** · Maw collapses 0/12."
     },
     {
      "gm": "**Rules from you (always on):** every enemy tonight is in the Bestiary (names in bold), and every fight has a ready-made map under **Map → Footfall locations**. No statblocks in this sheet on purpose."
     }
    ]
   },
   {
    "id": "1-morning-in-the-first-berth-10-15-min",
    "title": "1 · Morning in the first berth (10–15 min)",
    "blocks": [
     {
      "read": "**Read aloud:** There's no sunrise on Footfall. The Furnace Core just glows a little brighter when the day shift starts, and the whole Claw turns the colour of a bad bruise. Somewhere above you a crane drops a cargo pallet, and somebody screams at somebody else for it. Through the hull you can hear the Orks next door singing. Badly. Not the three notes. Something about teeth."
     },
     {
      "h": "Talia comes back (she's been out all night)"
     },
     {
      "p": "She smells of amasec and engine grease and isn't in the mood. What she learned, if they ask:"
     },
     {
      "ul": [
       "{{\"Nobody's seen the Lord-Captain since the}} Fortune {{left. Officially he's dead. Unofficially, someone's been buying Ashgrave star charts in old dynasty coin. A lot of them.\"}}",
       "{{\"Strand's people are fuelling a shuttle at the Bazaar end of the Claw. Guess where it's going.\"}} (Starts the clock below.)",
       "If Antonio asks what she's hiding (he caught her eyeing the Rosette): {{\"Plenty. Get me off this rock and I'll tell you some of it.\"}}"
      ]
     },
     {
      "h": "Oskar Vay brings the writ"
     },
     {
      "p": "Oskar knocks on the hull with a rolled-up salvage writ (Ironjaw's permission to strip the yacht), sweating, servo-skull short by one. {{\"Dockmaster says the tug's yours whenever you want it, Your... Your Inquisitorship. She also says, and I quote, 'tell them to move their arses.'\"}}"
     },
     {
      "h": "The Strand clock (0/4): lets them roam, keeps the pressure on"
     },
     {
      "p": "Tick it **once for every stop in town** before they go to the yacht (a shop, a bar, a long talk), or about every 45 real minutes."
     },
     {
      "table": [
       [
        "Ticks",
        "What happens"
       ],
       [
        "1",
        "Oskar on the Vox: {{\"Strand's shuttle is fuelled.\"}}"
       ],
       [
        "2",
        "Oskar: {{\"It just left.\"}} Nix starts asking Strand for more money (her price in §2 goes up 200₮)."
       ],
       [
        "3",
        "Strand's crew is aboard. They meet the **House Strand twist** (§2) for sure, in the gallery."
       ],
       [
        "4",
        "Strand's crew has the drive half out of its housing. The party has to talk, buy or fight it back. If they still don't go, the yacht is stripped by morning (see \"If they never go\")."
       ]
      ]
     },
     {
      "p": "The **Dock Stop** street event (§6A, roll 3) freezes the clock for a while: nobody launches, Strand included."
     },
     {
      "h": "Dask, before they leave the ship"
     },
     {
      "p": "Paulie has slept four hours in two days and his foot thing is acting up. Ask: {{\"What are we doing with the helmsman?\"}} Now there are four buyers (§4C). If they keep him, Dask hums all day. If someone mentions the Pit, Dask stops humming for a second."
     }
    ]
   },
   {
    "id": "2-the-saint-ossian-s-lament-ironjaw-s-sa",
    "title": "2 · The *Saint Ossian's Lament* (Ironjaw's salvage, the big one)",
    "blocks": [
     {
      "h": "The truth (GM only)"
     },
     {
      "ul": [
       "A minor Navigator house's yacht. It came through the Maw last week with nobody alive on board and drifted to the edge of the Claw, 40 minutes out by tug.",
       "**The Navigator, Ilsabet Ashgrave-Vey**, used to steer for the Ashgrave dynasty. She was **murdered** in her chamber (throat cut). Her log proves the Ashgrave Navigator's death last year was murder too, on Oriel's orders. Her log holds the **next coordinate fragment**.",
       "The yacht passed close to \"the singing in the void\". Something came back with it: **Warp Reflections** live in the black glass of the Navigator's dome. They copy whoever looks.",
       "**Factor Iolo Strand** paid **Crowmother Nix** and her Rustcrows to strip it first. Nix sent four in. Two are dead (smiling at a mirror). Two are barricaded in the cargo hold. Nix is on her barge, scared to go in.",
       "**Nix's side hustle (the dark joke):** she sold four rich idiots tickets for a \"Haunted Wreck Experience\" in a homemade tour pod (see Scene 2). That went exactly how you think.",
       "**Ironjaw's son:** the astropath's \"signals heard\" log includes a 20-year-old distress call from the scout ship *Hesper's Due*, signed **Lt. Cael Mabrenn**, with rough coordinates."
      ]
     },
     {
      "h": "Scene 1 · The tug out (5 min)"
     },
     {
      "p": "Ironjaw is on the tug herself, at the controls, chewing a bolt. She doesn't say why she came. She'll go as far as Nix's barge and no further: {{\"Somebody has to keep the engine warm. And I'm not going in there. I've heard that song before.\"}}"
     },
     {
      "read": "**Read aloud:** The *Saint Ossian's Lament* hangs at the edge of the Claw's lights like something that crawled out of a church and died there. A long, pale hull with gilded ribs, a saint carved on the prow with her hands over her eyes. Every window is dark except one: a round dome of black glass at the top, and in it, very faintly, something moves when you move. Clamped to her side is a scrapper's barge with its lights off. And clamped to *that*, swinging gently, is a little brass ball with portholes and a hand-painted sign: **WRECK TOURS · NIX'S HAUNTED EXPERIENCE · NO REFUNDS**."
     },
     {
      "p": "If they fly the *Reckoner* instead of taking the tug: Talia, Piloting DC 12, or the drive coughs (a scary minute, +300₮ on repairs)."
     },
     {
      "h": "Scene 2 · Nix's barge (talk, deal or fight)"
     },
     {
      "p": "Nix on the Vox, lights off: {{\"Morning, sweethearts. Salvage law: whoever's still breathing. Problem is, I'm not sure who that is in there.\"}}"
     },
     {
      "p": "**What she wants:** to get paid and get away. **What she'll admit** (any friendly talk): her crew went quiet after singing; \"the rich man\" is paying her. **What she won't mention until asked:** the tour pod."
     },
     {
      "ul": [
       "**Deal:** Persuasion DC 15, or **300–500₮** (+200 if the Strand clock is at 2+), or a share of the scrap. She admits Strand hired her, hands over the yacht's deck plan (advantage on the first Investigation aboard), and leaves.",
       "**The Rosette:** Deception with advantage. She's terrified, and she'll throw in her Strand contract (proof he hired her).",
       "**Antonio reads her:** she's terrified of the chamber, and she's counting Strand's purse in her head.",
       "**Fight:** if they insult or attack her, her crew fights from the barge (Bestiary below). She surrenders at half HP."
      ]
     },
     {
      "h": "The Haunted Wreck Experience (the tour pod)"
     },
     {
      "p": "Nix, when asked about the brass ball, very defensive: {{\"It's a premium experience. They signed a waiver. It mentions death thirty-seven times. I counted.\"}}"
     },
     {
      "ul": [
       "The pod is the *Gilded Sardine*: a brass ball bolted together from a lifeboat and a diving bell. Its pilot, a Rustcrow called **Kettle**, steers it with a grox-hide controller with two buttons, one of which doesn't do anything. Kettle is asleep in it.",
       "Four paying tourists went aboard the yacht nine hours ago. **They paid 2,000₮ each.** Three are alive, barricaded in the comms nook (room 4). The fourth is in the mirror lounge with the dead Rustcrows, also smiling.",
       "**The tourists:Percival Strand** (Factor Strand's nephew, 19, wants to be \"taken seriously\"), **Junia Quill** (Lady Merrow Quill's niece; a Ledgerer heiress with a quill tattoo), and **Tobble Wrent**, who has been narrating everything to a vox-recorder for his \"followers\" the entire time, including the death.",
       "**Why it matters:** rescuing Percival makes Strand owe them (he hates owing). Rescuing Junia makes Lady Quill owe them: **Ledgerer debt clock −1**. Tobble's recording, played in any bar, makes the party famous for a day (advantage on one Persuasion on Footfall)."
      ]
     },
     {
      "h": "Room by room (map: \"The Saint Ossian's Lament\")"
     },
     {
      "table": [
       [
        "#",
        "Room",
        "What's there"
       ],
       [
        "1",
        "Nix's barge",
        "Party starts here. Salvage crates (100₮ of copper wire if they're cheeky). Nix's cockpit."
       ],
       [
        "2",
        "Boarding tube",
        "Frost inside. Faint hymn-music from a broken vox somewhere ahead. Antonio hears it louder."
       ],
       [
        "3",
        "Gallery corridor",
        "Toppled statues of the saint. An open duct grille: a **Shadowkith** takes whoever lags behind (optional scare). The House Strand twist happens here."
       ],
       [
        "3b",
        "Mirror lounge",
        "Two dead Rustcrows and one dead tourist on couches, facing a long mirror, smiling. Their reflections are still smiling a beat after you look away. Perception DC 13 or Arcana/Religion DC 12: \"your reflection is late\". Smashing or covering this mirror gives the Reflections **disadvantage on their first attack** in room 7."
       ],
       [
        "4",
        "Comms nook",
        "The three tourists, barricaded, one very loud. The astropath's empty cradle and the **signals log** (Ironjaw's son, below)."
       ],
       [
        "5",
        "Cargo hold",
        "The two live Rustcrows behind a barricade of wine crates. They shoot at anything that moves. Persuasion DC 12 to talk them down. A crate of yacht wine (200₮)."
       ],
       [
        "6",
        "Engine room",
        "The drive core: the prize. Plasma vents (hazard squares). The lights flicker in time with the singing while they work."
       ],
       [
        "7",
        "Navigator's chamber",
        "Starts hidden. A round room under the black dome. Ilsabet dead on her throne, third eye wrapped in cloth, throat cut, a data-slate in her lap. **The fight.**"
       ]
      ]
     },
     {
      "h": "Scene 3 · Stripping the drive (skill challenge, ~1 hour in game)"
     },
     {
      "p": "**3 successes before 2 failures.** Any mix: **Athletics DC 13** (haul the core), **Tinker's tools or Int DC 14** (disconnect it safely), **Investigation DC 12** (find the coolant cut-off; Silvian's marks from Dask's sabotage help here, advantage if they bring him). The cousins can help (give advantage, once each)."
     },
     {
      "ul": [
       "**Success:** the drive comes out clean.",
       "**Two failures:** it comes out damaged. Repairs still free, but the *Reckoner* flies at half speed until Wazbolt or a shipwright fixes it (500₮).",
       "Each failure also makes noise: the Reflections in room 7 know they're there (no surprise for the party)."
      ]
     },
     {
      "h": "Scene 4 · The Navigator's chamber (the fight)"
     },
     {
      "read": "**Read aloud:** The dome is black glass, and in it are all of you, a little smaller, a little late. The Navigator sits on her throne with a strip of cloth over her third eye. Someone cut her throat neatly, like they'd practised. The singing is loud now, and it isn't coming from a vox. It's coming from the glass. Your reflection stops copying you. It smiles. Then it steps out."
     },
     {
      "ul": [
       "Each **Warp Reflection** goes for the PC it copied. They look exactly like the PCs, a heartbeat late, smiling.",
       "**Antonio** hears the voice under the song: {{\"Welcome, guests. We kept your room.\"}} Wisdom save DC 12 or 1 Insanity.",
       "**Garrus's reflection** can do what he can do. If you want to hint at his secret, it raises a hand and the air bends. Don't explain it.",
       "When the last one breaks, the dome cracks from side to side and the singing stops, mid-note."
      ]
     },
     {
      "h": "What they find (read these out)"
     },
     {
      "p": "**Ilsabet's log** (Navigator code: Investigation DC 14, or Talia helps):"
     },
     {
      "read": "\"Day 311. The Lord-Captain's man came aboard at Port Wander with a letter in the old hand. He asked for the Ashgrave route. I told him the Ashgrave Navigator took that route to his grave. He smiled and said, 'Yes. He did.'\"\n\"Day 318. Something is singing past the Maw. My eye won't close. The verse in the letter is a course: seventh light, three to the dark. At the hundred and twelfth, the Singer waits, under an eye that never blinks.\"\n\"Day 320. He wants me to steer for the singing star. I won't. If you're reading this, I didn't.\""
     },
     {
      "p": "This is the next **coordinate fragment**: \"under an eye that never blinks\" (a star that doesn't flicker, past the 112th bearing). Laid next to the hymn-book verse, it gives the first full leg of a course (§4B). Garrus touching the slate: the same faint pull from the Warp he felt from the hymn-book."
     },
     {
      "p": "**The signals log** (automatic if they search room 4 and mention her son; otherwise Investigation DC 12):"
     },
     {
      "read": "\"Scout ship *Hesper's Due*, Lieutenant Cael Mabrenn. Position follows. We've found the source of the singing. It's not a signal. It's a voice. It's beautiful. We're following it in. Tell Mother I'm sorry. Tell her I'll be home for—\" (static)"
     },
     {
      "h": "The House Strand twist (if the clock hits 3, or they're slow or loud)"
     },
     {
      "p": "A sleek shuttle clamps on the far side of the gallery. Four **House Trooper**s in cream-and-gold armour walk out. Strand on the Vox, all charm: {{\"Gentlemen. I have a writ that says this is mine. Shall we not be tiresome about it?\"}}"
     },
     {
      "ul": [
       "Ironjaw's writ beats his, but only on paper. Persuasion or Intimidation DC 14 makes the troopers wait for orders (Strand won't order a fight with a \"real Inquisitor\": the Rosette works on his men, not on him).",
       "**If they rescued Percival:** Strand withdraws, very politely, through his teeth. {{\"Do give my nephew back. I'll... consider us even.\"}}",
       "If it comes to a fight: fight in the gallery. The troopers fall back to their shuttle at half strength."
      ]
     },
     {
      "h": "Scene 5 · Back to Ironjaw"
     },
     {
      "p": "The drive goes on the tug. If Garrus brings the son's message, play it straight and quiet. She reads it twice. She doesn't cry in front of them. {{\"Get out of my office.\"}} Later that night a bottle of real amasec arrives at the berth with a note: {{\"Thank you. Find me those coordinates when you fly. — M.\"}}"
     },
     {
      "h": "Rewards in plain terms"
     },
     {
      "ul": [
       "**Free repairs**: her shipwrights fit the drive (3 days). **Free berth** for a month.",
       "**Carry-out salvage:** Navigator's jewel-set throne fittings (600₮ to Granny Ferris), a crate of yacht wine (200₮), Ilsabet's ring (her house seal: worth more as a clue).",
       "**The coordinate fragment** (milestone) and **the son's coordinates** (a future quest: Ironjaw wants to go there when they fly).",
       "**Ironjaw's friendship:** from now on she warns them whenever someone asks about their ship.",
       "**Tourists:** Junia Quill = debt clock −1. Percival = Strand owes them. Tobble = one famous day. Kettle, the pod pilot, will sell them the *Gilded Sardine* for 300₮ (it holds 3 people and has 2 buttons)."
      ]
     },
     {
      "h": "Bestiary & maps for this job"
     },
     {
      "table": [
       [
        "Where",
        "Who (Bestiary)"
       ],
       [
        "Barge (only if the deal fails)",
        "**Crowmother Nix** + 4 **Rustcrow Scavenger**"
       ],
       [
        "Cargo hold (they surrender easily)",
        "2 **Rustcrow Scavenger**"
       ],
       [
        "Gallery (optional scare)",
        "1 **Shadowkith**"
       ],
       [
        "Gallery (House Strand twist)",
        "4 **House Trooper** (+ Strand on the Vox)"
       ],
       [
        "Navigator's chamber",
        "3 **Warp Reflection**, +1 per cousin who comes along"
       ]
      ]
     },
     {
      "p": "Map: **Map → Footfall locations → \"The Saint Ossian's Lament (derelict yacht)\"**. The chamber starts hidden."
     },
     {
      "h": "If they skip it, or sell out"
     },
     {
      "ul": [
       "**Sell the drive to Strand**: he pays 3,000₮. Ironjaw hears within a day: repairs and berth are off, and she charges full price forever.",
       "**Buy Nix out completely** (she brings the drive out): 1,000₮ on top of her deal. They miss the logs. Ironjaw is polite and disappointed.",
       "**Never go:** Strand's crew strips it in 3 days. The tourists die (Tobble's last recording turns up in the Ghost Market). Repairs cost 6,000–8,000₮."
      ]
     }
    ]
   },
   {
    "id": "3-fight-night-at-the-pit-da-last-waaagh",
    "title": "3 · Fight night at the Pit: DA LAST WAAAGH",
    "blocks": [
     {
      "gm": "**The joke:** it's Rocky IV. Rokky \"Da Stallion\" Balgrot is a small, stubborn Ork debt-collector who trains by punching frozen grox in a meat locker. Ivan Drakka is the Ledgerer Guild's lab-grown, bionic prize fighter, paid for on a 400-year payment plan. Last month Drakka killed Rokky's best friend, Apollo Kreed, in an \"exhibition\". He shrugged: {{\"If he dies, he dies.\"}} Tonight is the rematch nobody asked for, streamed on Grotflix off a Gretchin on a bicycle generator. The betting is run by the bank. Losers who can't pay go in a debtor cage. Everyone thinks this is normal."
     },
     {
      "h": "How they hear about it"
     },
     {
      "p": "Posters on every bulkhead in the Claw and the Spine. A Gretchin with a vox-horn shouting the card past the berth. Or Snazz Paulz calls Antonio out on the vox-feed (way in 1)."
     },
     {
      "read": "**The poster (best fight-promo voice):** TONITE! NINTH BELL! DA PIT PRESENTS: **DA LAST WAAAGH!!!** ROKKY \"DA STALLION\" BALGROT versus IVAN DRAKKA, brought to you by DA LEDGERER GUILD! FOR KREED! FOR DA BELT (it's a tank tread)! Co-main: SNAZZ PAULZ (undefeated!!) versus **OPPONENT TBA**!!! Plus: DA LADDER, ten fights, ten purses, open to any git wiv a pulse. Live on **GROTFLIX**. Bets by **DRAFTSQUIGZ**. When da fun stops, da squig starts."
     },
     {
      "h": "The card"
     },
     {
      "table": [
       [
        "Bout",
        "The story"
       ],
       [
        "**Main event**: Rokky Balgrot vs. Ivan Drakka",
        "Rokky is short, scarred and fighting for no purse. His shy Gretchin girlfriend Adreen has begged him not to. Drakka is enormous, silent, wired to monitoring cables, and has said exactly one thing all week: {{\"I must break you.\"}} His Guild handlers read his heart rate off a slate between rounds."
       ],
       [
        "**Co-main**: Snazz Paulz vs. Opponent TBA",
        "The Ork influencer. Undefeated against: a retired tech-priest, a 112-year-old ex-champion in a hover-chair, a Gretchin in a blindfold, and a grox (disputed). Sells his own fungus-brew, PRYME. Wants an opponent with \"clout\". Run it as a real fight. **Beat him: 1,000₮ purse** and Gitgrabba brings up his lost banner. **Lose: 200₮** and Snazz posts the clip all week."
       ],
       [
        "**Da Ladder**",
        "Ten fights, rising purses. Any crew can sign up (§3B)."
       ],
       [
        "Undercard",
        "Skabrak arm-wrestles anyone for teef (he wants Garrus). Squig race. A debtor fights a squig for a week off his sentence (he's on week four)."
       ]
      ]
     },
     {
      "h": "Furniture"
     },
     {
      "ul": [
       "**Grotflix** freezes whenever the bicycle Gretchin gets tired. It always freezes at the knockout.",
       "**Tickets:** 10₮ + 25₮ \"convenience fee\" + 15₮ \"squig handling fee\" + 5₮ \"fee fee\". Ringside 200₮.",
       "**DraftSquigz** is the Ledgerers' betting slate, run by **Grubnatz** the Gretchin bookie. \"Bet now, owe forever.\" The debtor-cage terms are on the back of every slip in very small writing. A bet they can't cover goes on their debt (debt clock +1 per 500₮).",
       "Drakka's corner is the Ledgerers. Auditor Venn is ringside with a slate, cheering very quietly."
      ]
     },
     {
      "h": "Ways in (they stack)"
     },
     {
      "ol": [
       "**\"I want da Inkwizitor.\"** Snazz calls Antonio out on the feed: {{\"Oi, Inkwizitor! I've beaten a GRANDAD! Get in da ring! CLIP DAT!\"}} Refusing is fine, but the station sees it (no advantage on Deception with the Rosette for a day).",
       "**The Battle of the Pauls.** Paulie hates Snazz personally. {{\"There's only room on this station for one Paul.\"}}",
       "**Sell Dask as \"Opponent TBA\"** for 600₮ \"or 2,000 in exposure\". Snazz KOs him in round 1. Dask sings the three notes into the live feed to the whole station (Heat +1; the Choir comes for the party this week).",
       "**Grubnatz wants it fixed.** He has a fortune on Drakka. He pays **2,000₮** to make sure Rokky goes down (spike Rokky's water, Sleight of Hand DC 15). Or he pays **1,500₮** for their fighter to dive against Snazz in round 2.",
       "**Bet** on anything (§3A). **Climb the ladder** (§3B)."
      ]
     },
     {
      "h": "Pit rules (Gitgrabba reads them, proudly)"
     },
     {
      "ul": [
       "**ANYTHING GOES.** Guns, blades, grenades, spells, stims, \"weird stuff\": all legal in every Pit fight, main card and all ten ladder fights. \"If ya brought it, ya can use it.\" The crowd loves a flamer.",
       "No disqualifications. The Gretchin ref only counts KOs and hides behind the turnbuckle.",
       "Win at 0 HP, by ring-out, or when they yell \"ENUFF\". Grot medics drag anyone at 0 HP out and stabilise them, so it's usually a KO, not a funeral. The only foul: shooting someone after they yelled \"ENUFF\"."
      ]
     }
    ]
   },
   {
    "id": "3a-betting-and-the-10-roll-fight",
    "title": "3A · Betting and the 10-roll fight",
    "blocks": [
     {
      "h": "Wagers"
     },
     {
      "p": "Grubnatz takes **100, 200 or 500₮** per bet, one bet per person per fight. He takes a 10% cut of winnings (\"da vig\")."
     },
     {
      "table": [
       [
        "Odds",
        "Bet 100",
        "Bet 200",
        "Bet 500"
       ],
       [
        "Favourite (1 to 2)",
        "wins 50",
        "wins 100",
        "wins 250"
       ],
       [
        "Even (1 to 1)",
        "wins 100",
        "wins 200",
        "wins 500"
       ],
       [
        "Underdog (2 to 1)",
        "wins 200",
        "wins 400",
        "wins 1,000"
       ],
       [
        "Long shot (5 to 1)",
        "wins 500",
        "wins 1,000",
        "wins 2,500"
       ]
      ]
     },
     {
      "p": "Main event: **Drakka is the favourite**, **Rokky the underdog**. Side bet: \"KO before exchange 5\", long shot."
     },
     {
      "h": "How a fight is decided: 10 exchanges"
     },
     {
      "ol": [
       "**Who rolls:** Gabe rolls for one fighter, Mateo for the other (let them pick sides, or make them roll for the fighter they bet against). Or you roll it all and narrate.",
       "**Each exchange:** both roll **d20 + the fighter's bonus**. Higher wins the exchange. A tie is a clinch: nobody scores.",
       "**Natural 20 = knockdown:** it counts as 2 exchanges won, and the fighter who went down gets −2 on the next roll.",
       "**Three knockdowns on one fighter = KO.** The fight ends there.",
       "After 10 exchanges, **most exchanges won** takes it. Still level: the crowd decides. Whoever's side shouts louder wins (a quick Performance or Intimidation roll from each player)."
      ]
     },
     {
      "h": "Fighter bonuses"
     },
     {
      "table": [
       [
        "Fighter",
        "Bonus",
        "Special"
       ],
       [
        "Ivan Drakka",
        "+5",
        "From exchange 6, if he's behind: **−2** (\"surprised he bleeds\")"
       ],
       [
        "Rokky Balgrot",
        "+2",
        "From exchange 7, if he's behind: **+3** (the training montage kicks in; play \"Eye of the Tiger\" if you've got it)"
       ],
       [
        "Snazz Paulz",
        "+3",
        "vs. a PC, run a real fight instead"
       ],
       [
        "Skabrak (arm-wrestling)",
        "+5",
        "vs. a PC: Athletics contest, best of 3"
       ],
       [
        "Gorbad Bigmouf",
        "+4",
        "—"
       ],
       [
        "The debtor vs. the squig",
        "+0 vs +3",
        "The debtor gets +2 per PC cheering for him"
       ]
      ]
     },
     {
      "h": "The players can mess with it"
     },
     {
      "ul": [
       "**Cheer a fighter:** Performance DC 13 = +2 on one roll.",
       "**Heckle the other one:** Intimidation DC 14 = −2 on one roll.",
       "**Spike a corner's water:** Sleight of Hand DC 15 = −3 on that fighter's next 3 rolls. Caught = Heat +1 and Grubnatz wants a word.",
       "**Antonio, quietly** (Subtle magic): a nudge worth ±3 on one roll. The ref can't see it. Grubnatz can smell it (Insight 15) and wants a cut.",
       "**Rokky's corner asks for help:** if a PC trains with Rokky before the fight (meat locker, Athletics DC 12), Rokky starts at +3 instead of +2."
      ]
     },
     {
      "h": "After the main event"
     },
     {
      "ul": [
       "**Rokky wins:** he grabs the vox-horn: {{\"If I can change, and you can change, everybody can change!\"}} Half the Pit cries. Venn quietly deletes a line on his slate. ADREEEEN.",
       "**Drakka wins:** Rokky stays down. Drakka looks at the body, then at the crowd. {{\"If he dies, he dies.\"}} Rokky lives (the Mad Dok charges Adreen 400₮). The Ledgerers book Drakka for ladder fight 9.",
       "Either way, Grotflix froze at the knockout, and half the station is arguing about it."
      ]
     }
    ]
   },
   {
    "id": "3b-da-ladder-ten-fights-rising-purses",
    "title": "3B · Da Ladder: ten fights, rising purses",
    "blocks": [
     {
      "p": "**How it works:** a standing arena ladder, like the fighting pits in the Elder Scrolls games. The crew signs up with Gitgrabba and fights in order. After any win they can **walk away and keep every purse so far**, and **come back any night to pick up at the next fight** (Grubnatz chalks their rank on the wall). A loss ends that night's run and that fight's purse; they can try it again next time. So when they need scratch, the Pit is always open. Ork rules: knocked out, not killed, unless someone refuses to yield."
     },
     {
      "ul": [
       "**Who fights:** built for Antonio and Garrus plus up to two of Talia or the cousins. If all six go in, add about a third more enemies.",
       "**Rest:** the Mad Dok patches them up after fights 3, 6 and 8 (counts as a short rest; 50₮ each, \"plus parts\").",
       "**Betting on yourselves:** fights 1–3 Grubnatz won't take it (\"too easy\"); 4–6 even; 7–8 underdog; 9–10 long shot.",
       "**Each fight has its own map:Map → Footfall locations → \"Pit ladder 1: Da Grot Rush\"** through **\"Pit ladder 10: Da Big Un\"** (type \"ladder\" in the search). The arena changes every fight: a different size and shape each time, from a small 22×18 grot pen to an octagon cage, twin rings with a bridge, the Dok's sunken drain and a 42×30 grand arena for the Squiggoth. The party starts in the fighters' tunnel (south); enemies come through the pen gate (west) and the north door."
      ]
     },
     {
      "table": [
       [
        "#",
        "Fight",
        "Bestiary",
        "Purse"
       ],
       [
        "1",
        "**Da Grot Rush.** Like the cultists on the opening ship: lots of them, all pushovers. Half try to run after the first one drops.",
        "12 **Gretchin** + 2 **Snotling Mob**",
        "500₮"
       ],
       [
        "2",
        "**Squig Stampede.** The gate opens and the squig pen empties. One of them is ticking.",
        "6 **Attack Squig** + 1 **Bomb Squig**",
        "1,000₮"
       ],
       [
        "3",
        "**Debtors' Night.** Ledgerer debtors from the cages, fighting for a week off their sentence. They beg not to be finished. Dark, and the crowd loves it.",
        "2 **Rioting Mob** + 4 **Underhive Ganger**",
        "1,500₮"
       ],
       [
        "4",
        "**Da Boyz.** A proper Ork mob with a herder and his grots.",
        "5 **Ork Boy** + 1 **Runtherd** + 4 **Gretchin**",
        "2,000₮"
       ],
       [
        "5",
        "**Snazz Paulz and his Hype Crew.** If they already beat Snazz in the co-main, it's his \"revenge tour\". He films it.",
        "**Snazz Paulz** + 4 **Ork Boy**",
        "3,000₮"
       ],
       [
        "6",
        "**Burna Night.** The ring floor is soaked in promethium. Anything that touches fire, burns.",
        "2 **Burna Boy** + 3 **Ork Boy**",
        "4,000₮"
       ],
       [
        "7",
        "**Da Rusty Fangz.** The rival Ork crew's champion and his Nob. Win and Gorbad respects them (Gitgrabba's banner hook).",
        "**Gorbad Bigmouf** + 1 **Ork Nob** + 3 **Ork Boy**",
        "5,000₮"
       ],
       [
        "8",
        "**Da Mad Dok's Masterpiece.** Two stitched-together brutes and the Dok himself, who keeps \"fixing\" them mid-fight.",
        "1 **Mad Dok** + 2 **Mutant Brute**",
        "6,500₮"
       ],
       [
        "9",
        "**Ivan Drakka.** If he won the main event, he wants more. If he lost, his handlers need him to win something tonight to save the brand. {{\"I must break you.\"}}",
        "**Ivan Drakka**",
        "8,500₮"
       ],
       [
        "10",
        "**Da Big Un.** Gitgrabba's prize: a squiggoth the size of a shuttle, with grot handlers on its back.",
        "1 **Squiggoth** + 4 **Gretchin**",
        "12,000₮ + the belt"
       ]
      ]
     },
     {
      "p": "**The whole ladder pays 44,000₮**. The first two (1,500₮) nearly cover a partial fix; by fight 5 (8,000₮) they can pay for full repairs. **The belt** (a tank tread) makes them Pit champions: free drinks in the Pit forever, Gitgrabba's friendship, and every Ork on Footfall knows their names. Snazz Paulz asks for a collab."
     },
     {
      "h": "Bestiary & map (main event and co-main)"
     },
     {
      "table": [
       [
        "Who",
        "Bestiary"
       ],
       [
        "The main event (if a PC ends up in it)",
        "**Rokky \"Da Stallion\" Balgrot** (CR 4), **Ivan Drakka** (CR 7)"
       ],
       [
        "Co-main",
        "**Snazz Paulz** (CR 3)"
       ],
       [
        "If the crowd riots",
        "4 **Ork Boy** + 6 **Gretchin**; Gitgrabba stops it after 3 rounds"
       ],
       [
        "People",
        "**Kaptin Gitgrabba**, **Grubnatz**, **Skabrak** (Named NPCs)"
       ]
      ]
     }
    ]
   },
   {
    "id": "4-the-other-open-quests-tonight-s-angle",
    "title": "4 · The other open quests (tonight's angle)",
    "blocks": [
     {
      "p": "Full detail for each lives in the app (Quest log → the quest → \"Running it\"). This is what's new or likely tonight."
     },
     {
      "h": "4A · Mother Sabine's missing flock (MAIN)"
     },
     {
      "ul": [
       "**Hook tonight:** barefoot **Ennie** (14, hums) tugs a sleeve on the Spine: {{\"Are you the ship from the Breach? Mother Sabine prays for people like you.\"}} Or Talia: {{\"Dask said half her flock sings. I'd rather know which half before they come for the book.\"}}",
       "**Sabine's pitch:** 12 of her congregation went into the Hush; the rest hum when they pray. 3,000₮, everything the shrine has.",
       "**Parody beat at the Shrine:** the Ecclesiarchy has just ruled that hymns composed by servitors earn no tithe; only \"human-made worship\" counts. Sabine's servitor organ has been unplugged in protest. In the silence you can hear the congregation humming the three notes, perfectly in tune. Nobody taught them.",
       "**Acolyte Bram** (Saints & Sundries) is the Choir's courier. The money comes in a sealed pouch and he doesn't know whose it is. He's also selling **Saint Ozzimpia's Blessed Drops**: \"You stop being hungry. Then you stop being.\" (They're harmless. Mostly.)",
       "**Path:** Shrine → the Hush (Stealth DC 13 or 4 **Hush Mutant**) → the singing room: **Remade Preacher** (Brother Hollis), 2 **Choir Whisperer**, 4 **Choir Cultist**, 2 **Remade** rise in round 2.",
       "**Maps:** \"Shrine of the Last Light & Saints and Sundries\", \"The Hush (dark lower decks)\", \"The singing room (flooded reactor hall)\".",
       "**Bonus buyer:** Calcus Calinnicus (Black Brotherhood) pays 1,000₮ for a dead Choir preacher."
      ]
     },
     {
      "h": "4B · Read the Codebook's verses"
     },
     {
      "ul": [
       "With Ilsabet's log (§2) they have two pieces: \"Seventh Light, then Three to the Dark, then the Singer at the 112th\" + \"under an eye that never blinks\".",
       "**Who can read stars:Attar Soloket**, the blind astropath by the Wall of Names (300₮): {{\"Not prayers. A path. It ends where something sings. I've been dreaming it for a month. There's a man standing on it, in a captain's coat.\"}} Or Ironjaw's charts (free, after the *Lament*). Or **Gaunt-Ghhul**, who wants what's sewn in the spine.",
       "**Check:** Investigation DC 15, or DC 12 with Talia, Soloket or Ironjaw's charts. Success: the first leg of the course, pointing past the Maw into a region the chart marks \"Forbidden\".",
       "**Second buyer for the log:Vladaym Tocara** (Kasballica Tower) pays **3,000₮** for proof Ilsabet was murdered. The Navigator houses want a name. Selling it doesn't lose the clue if they copy the key line first (Investigation DC 12)."
      ]
     },
     {
      "h": "4C · Decide Dask's fate (four buyers now)"
     },
     {
      "table": [
       [
        "Buyer",
        "Offer",
        "What happens to him"
       ],
       [
        "Auditor Venn (Ledger House)",
        "500₮ (Persuasion DC 15: 700)",
        "Ledger House cells. Venn lets them question him later, 50₮ a visit."
       ],
       [
        "Snazz Paulz (the Pit)",
        "600₮, \"or 2,000 in exposure\"",
        "Opponent TBA. Sings on the live feed (§3)."
       ],
       [
        "The Pit's Orks",
        "300₮ in teef (Intimidation DC 12: 450)",
        "\"Good distraction, dis one. In da ring wiv a squig.\""
       ],
       [
        "Talia's \"friend\"",
        "800₮",
        "It's House Strand. Strand learns everything Dask knows."
       ]
      ]
     },
     {
      "p": "Or let him go and tail him (Stealth DC 14): straight down to the singing room. If they keep him past tonight, the Choir tries to take him back from the berth at night: **Choir Whisperer** + 2 **Choir Cultist**, map \"The Claw docks & Ironjaw's office\". Antonio still hasn't read his mind: {{\"The Prophet's voice speaks in the dark under Footfall. He'll remake us all.\"}}"
     },
     {
      "h": "4D · Get the *Reckoner's Due* flying (the money maths)"
     },
     {
      "table": [
       [
        "Route",
        "Cost or gain"
       ],
       [
        "Ironjaw's *Lament* job",
        "Free repairs (best value)"
       ],
       [
        "Wazbolt fixes it free if they \"lose\" his debt paperwork (Venn's collection)",
        "Free, Orky: +1 to Piloting for speed, on a natural 1 something falls off (100₮)"
       ],
       [
        "Pay a proper refit / partial fix",
        "6,000–8,000₮ / 2,000₮ (half speed)"
       ],
       [
        "Sell the servo motor",
        "+1,500₮ (Granny Ferris)"
       ],
       [
        "Beat Snazz / fix a fight / take a dive",
        "+1,000 / +2,000 / +1,500₮"
       ],
       [
        "Climb the Pit ladder (§3B)",
        "+500 up to +44,000₮ for all ten"
       ],
       [
        "Sell Ilsabet's log to Tocara",
        "+3,000₮"
       ]
      ]
     },
     {
      "h": "4E · The Ashgrave debt (Venn)"
     },
     {
      "ul": [
       "Venn sends a clerk to the berth: {{\"The Auditor would be delighted to see you at the Ledger House. Today is the... well. He'll tell you.\"}} Debt clock +1 if they ignore him two days running.",
       "**New at the Ledger House (parody beat):** the Guild has launched **Pay-in-Four**. \"Split any debt into four interest-free payments. Collateral: one organ per payment. Choose your organs from our convenient menu.\" Venn is very proud of it. There's a queue.",
       "**Also new:** the Ledgerers bought the Gallows Crane. Debtors in the cages can now upgrade to **Cage+** for 10₮ a day: you get a little roof.",
       "**The schedule:** 2,000₮ a month, first payment in 30 days. Persuasion DC 15: 1,500 a month and clock −1. Making Venn look good (bring Dask, do his collection, Junia Quill rescued) = clock −1 each.",
       "**The Rosette on Lady Quill:** Deception DC 18. If it fails, Heat +2 and she quietly sends for a real Inquisitor.",
       "Fight only if they fight their way out: 4 **Claw Warden** + a **Ledgerer Collector** in 1d4 rounds. Map: \"The Ledger House\"."
      ]
     }
    ]
   },
   {
    "id": "5-free-roam-where-did-they-go",
    "title": "5 · Free roam: where did they go?",
    "blocks": [
     {
      "p": "Every stop gives **one hook and one clue**, and ticks the **Strand clock** (§1). If they stall for 5 minutes, roll on §6A."
     },
     {
      "table": [
       [
        "They go to…",
        "Who / what's new tonight",
        "Map"
       ],
       [
        "**The Gilded Grox** (Spine)",
        "Ma Ketta (\"pet\"). Rumours (§6C) for a round. A Vell boy leaves a caged bird on their table: dinner invite, eight bells (the sit-down).",
        "The Gilded Grox"
       ],
       [
        "**The Pit**",
        "Fight-night posters, Snazz filming in the bar, Gitgrabba's empty banner pole, Wazbolt drunk on the floor.",
        "The Pit"
       ],
       [
        "**The Claw** / Ironjaw's crane cab",
        "The tug, the writ, the gallows cages (Cage+), Oskar sweating.",
        "The Claw docks"
       ],
       [
        "**Bazaar of Hulls**",
        "Brass Uncle's \"GUNS GUNS GUNS\" vs Strand's \"MORE GUNS MORE GUNS\": they've started a price war. One is selling a lasgun for 1₮ with a 300₮ \"activation subscription\".",
        "Brass Uncle's Arms"
       ],
       [
        "**Shrine of the Last Light**",
        "Sabine, Ennie, Bram, the unplugged servitor organ (§4A).",
        "Shrine"
       ],
       [
        "**Ledger House**",
        "Venn, Pay-in-Four, Lady Quill (if clock 5+).",
        "The Ledger House"
       ],
       [
        "**Gaunt-Ghhul's stall**",
        "His geode hums when the hymn-book is near. He wants \"what's sewn in the spine\".",
        "Gaunt-Ghhul's Memory Stall"
       ],
       [
        "**Junk Tithe** (Granny Ferris)",
        "Curios 200₮ a roll. A man is digging through her scrap for his lottery chit (§6A).",
        "The Junk Tithe"
       ],
       [
        "**Flophouse Row**",
        "Contract work (guard 100₮/day). The \"job interview\" scam (§6A).",
        "Flophouse Row"
       ],
       [
        "**The Hush**",
        "Dark, damp, humming. Sabine's quest, the Drowned Saint bar, the Ghost Market after lights-down.",
        "The Hush"
       ],
       [
        "**Wall of Names**",
        "A widow adds the *Penitent Fortune*. Attar Soloket's booth (§4B).",
        "Footfall: the Spine"
       ]
      ]
     },
     {
      "h": "Quick voices"
     },
     {
      "table": [
       [
        "Who",
        "First line"
       ],
       [
        "Ma Ketta",
        "\"Sit down, pet. You look like a man who owes somebody.\""
       ],
       [
        "Kaptin Gitgrabba",
        "\"Oi! Fresh meat! You 'ere to fight, bet, or cry? All three is allowed.\""
       ],
       [
        "Snazz Paulz",
        "\"Smile for da skull! Dis is CONTENT, ya gits!\""
       ],
       [
        "Grubnatz",
        "\"Bets, bets, lovely bets! Odds for everyfing! Even you dyin'!\""
       ],
       [
        "Auditor Venn",
        "\"Today is the... oh, it's a wonderful day for paperwork.\""
       ],
       [
        "Factor Strand",
        "\"Let me take this burden off your hands. Truly, it's no trouble.\""
       ],
       [
        "Mother Sabine",
        "\"Emperor keep you. I haven't slept. Please, sit.\""
       ],
       [
        "Brass Uncle",
        "(three arms folded) \"I've met a real Inquisitor, son. You want to try that again?\""
       ],
       [
        "Granny Ferris",
        "\"Everything's scrap, dearie. Some of it just doesn't know yet.\""
       ]
      ]
     },
     {
      "h": "Shopping in 30 seconds"
     },
     {
      "ul": [
       "Open the GM screen's Shops tab and hit **📣 Show wares**. Five minutes of browsing, then something happens (§6A).",
       "Haggle: one Persuasion. DC 12 = 10% off, DC 16 = 20%. Fail by 5+ = price up 10%.",
       "Back rooms: bribe (50₮ is a doorman, 100 steps, 500 top tier), intimidate, fast-talk or a favour.",
       "**The Rosette:** advantage on fast-talk, except with Brass Uncle and Sister Gristle, who've seen real ones (hostile, Heat +2).",
       "Prices: room 20/100 · stew 5 · berth 50/day · Healing Potion 500 · curio crate 200 · deckhand/armsman/tech-adept 20/50/200 a week."
      ]
     }
    ]
   },
   {
    "id": "6-footfall-random-events-expanded",
    "title": "6 · Footfall random events (expanded)",
    "blocks": [
     {
      "p": "Roll when they wander, stall, or after anything loud. **6A** is street life (some of it parody), **6B** is when it turns into a fight, **6C** is what they overhear, **6D** is the Inquisitor lie catching up with Antonio."
     },
     {
      "h": "6A · Street events (d20)"
     },
     {
      "ol": [
       "**Deck-quake.** Gravity drops to half for a minute. Everything loose floats, including a stall of live squigs.",
       "**Pickpocket** (Sleight of Hand +5) goes for the hymn-book. Perception DC 14 to catch a grubby kid with a three-note charm round her neck.",
       "**Dock Stop.** A tech-priest contractor's \"copper-to-holy-optic upgrade\" crashes Oskar's dock cogitator. Every berth clamp on Footfall freezes for four hours; nothing launches. Strand's shuttle is stuck too (Strand clock paused), unless they're already out.",
       "**Press-gang** tries to \"recruit\" a cousin (Gaius volunteers to be recruited so he can beat them up inside). Can become brawl 3.",
       "**The job interview.** A smiling recruiter on Flophouse Row: \"Senior Void-Engineer, fully remote, unlimited leave, equity in the ship!\" Step one of the interview is giving him your ship's access codes to \"run a quick skills test\". (He's a thief. The last crew who took the test woke up with no ship.) Insight DC 12 spots it. Can become brawl 8.",
       "**The petition.** 165,000 signatures, mostly servitors, demanding the tech-priests bring back the old Fabricator \"in the leather robe\". The council of the Furnace Core has rejected it. A servitor sobs, which servitors can't do.",
       "**Ork brawl** spills out of a corridor. Join in, bet on it, or walk round. (Brawl 1.)",
       "**A Ledgerer clerk** follows them taking notes. If confronted: \"Just a routine valuation of your kidneys, sir.\"",
       "**Lights die** across the deck. In the dark, a hundred people hum three notes. The lights come back. Nobody mentions it.",
       "**A beggar** sees the Ashgrave crest: {{\"Your lot left us all to die.\"}} Spits. Walks off. Has an old dynasty coin.",
       "**The lottery chit.** A weeping man is digging through Granny Ferris's scrap for the Ledgerer lottery chit he binned by accident. It's worth 12,000₮. He'll give 10% to anyone who finds it (Investigation DC 15, an hour). If they find it: the Ledgerers honour it \"in convenient instalments over four hundred years\".",
       "**The streamer.** Claw Wardens are arresting a vox-streamer who rode a cargo pallet down the coolant canal for views. His visa ran out three years ago. He begs the party to film it. Tobble Wrent (if rescued) is furious he didn't think of it.",
       "**Tip screen.** A servitor at a stew stall asks for a tip: 20%, 25%, 30%, or \"a finger\". Ma Ketta, if she hears: {{\"We don't do that here, pet. Yet.\"}}",
       "**The Spine-Line tram** rattles past and a door panel falls off it, mid-run. The tram company's vox: \"Within tolerances.\" A PC on board: Dex save DC 12 or dangles.",
       "**Bricked arm.** A dock worker's bionic arm locks up mid-handshake with a PC: his Omnissiah+ subscription lapsed. 10₮ unlocks it. He can't reach his wallet; it's in the other hand.",
       "**A Vell boy** with a caged bird finds Antonio: dinner, eight bells, the Grox back room. (The sit-down.)",
       "**Street preacher:** \"The Maw is closing!\" People laugh, a bit too nervously. He's right (Maw clock, if you want it, +1).",
       "**Snazz Paulz** walks past filming. He points the skull at a PC: \"Who's dis? Are you famous? Say PRYME.\" (Hook for §3.)",
       "**Squig loose.** A runaway Attack Squig from the Pit races down the Spine with a Gretchin hanging onto the chain. Catch it (Athletics DC 13): Gitgrabba owes them a drink. (Brawl 2 if they fail.)",
       "**Vox from the singer** (Antonio only): {{\"You found the Navigator. She sang beautifully, at the end.\"}} Use only after the *Lament*."
      ]
     },
     {
      "h": "6B · When it turns into a fight (d8)"
     },
     {
      "table": [
       [
        "d8",
        "How it starts",
        "Bestiary",
        "Map"
       ],
       [
        "1",
        "Ork brawl / post-fight riot. Nobody's angry; it's how Orks say hello.",
        "4 **Ork Boy** + 4 **Gretchin**",
        "The Pit, or Footfall: the Spine"
       ],
       [
        "2",
        "Escaped squigs in the Spine market.",
        "3 **Attack Squig**",
        "Footfall: the Spine"
       ],
       [
        "3",
        "The press-gang won't take no.",
        "2 **Claw Warden** + **Warden Sergeant** (bribe: 300₮)",
        "The Claw docks"
       ],
       [
        "4",
        "Jory Kell picks a fight at the bar: \"Inquisitor, eh? Prove it.\"",
        "**Jory Kell (and the Kell brothers)** + 2 **Spine Knuckle**",
        "The Gilded Grox, or Spine dive"
       ],
       [
        "5",
        "A Choir snatch team goes for the hymn-book in a crowd.",
        "**Choir Whisperer** + 2 **Choir Cultist**",
        "Footfall: the Spine"
       ],
       [
        "6",
        "Vell rent collectors lean on the stall the party is shopping at.",
        "2 **Vell Family Soldier** + **Vell Capo**",
        "Spine dive, or Brass Uncle's"
       ],
       [
        "7",
        "Blackout: Hush mutants come up through a floor grate.",
        "4 **Hush Mutant**",
        "The Hush"
       ],
       [
        "8",
        "The \"recruiter\" (7A, roll 5) and his crew try it the hard way at night.",
        "**Bounty Hunter** + 3 **Underhive Ganger**",
        "Flophouse Row"
       ]
      ]
     },
     {
      "p": "**Heat:** public brawl with no deaths +0 · public killing +2 · killing a Warden or shopkeeper +3. Whistle = 1d4 **Claw Warden** in 1d4 rounds."
     },
     {
      "h": "6C · Overheard on Footfall (d12, one per drink, bribe or favour)"
     },
     {
      "ol": [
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
       "\"Snazz Paulz wanted to fight Drakka. Drakka's people said no. So he fought someone's grandad.\""
      ]
     },
     {
      "h": "6D · The Inquisitor rumour (d6, roll once a session or when Antonio flashes the badge)"
     },
     {
      "ol": [
       "A shopkeeper slides Antonio 50₮ \"for the Emperor's work\", unasked, and begs him not to look in the back room.",
       "A sobbing man falls to his knees in the Spine and confesses to heresy (he once ate a xenos fruit). Crowd gathers. What does the Inquisitor do?",
       "Snazz Paulz calls him out on the vox-feed (§3, way in 1).",
       "Three ships try to leave Footfall at once \"for unrelated reasons\". The Claw jams for an hour. Ironjaw sends a one-word Vox: {{\"Really?\"}}",
       "Brass Uncle sends a polite note: he's met a real one, and he'd like to \"compare seals sometime\". Heat +1 if Antonio ignores it.",
       "A quiet woman in grey asks Antonio which Ordo he's with, then leaves without waiting for the answer. (Seed: a real Witch Hunter is on Footfall. Use her later, not tonight.)"
      ]
     }
    ]
   },
   {
    "id": "7-table-tools",
    "title": "7 · Table tools",
    "blocks": [
     {
      "h": "Heat (0/6)"
     },
     {
      "p": "2 prices up 10% · 3 Warden squad on their trail (Warden-Captain Hesk Damarr) · 4 bounty posted + a **Bounty Hunter** · 5 the *Reckoner* is clamped · 6 the station turns on them."
     },
     {
      "h": "Clocks to track tonight"
     },
     {
      "table": [
       [
        "Clock",
        "Moves when"
       ],
       [
        "Strand's race 0/4",
        "Each town stop before the *Lament* (§1)"
       ],
       [
        "Ledgerer debt 0/8",
        "+1 ignoring Venn two days, +1 per 500₮ of lost bets on credit · −1 Junia Quill rescued, −1 soft schedule, −1 making Venn look good"
       ],
       [
        "Heat 0/6",
        "See §6B"
       ]
      ]
     },
     {
      "h": "Names on the fly (d12)"
     },
     {
      "p": "1 Jory Kell · 2 Mags Ottenbrau · 3 Brother Fenn · 4 Lurk · 5 \"Two-Shots\" Darr · 6 Pell Hask · 7 Old Sorrow · 8 Kettle · 9 Grubnatz · 10 Skabrak · 11 Teska Vane · 12 \"Rat-King\" Ollo"
     },
     {
      "h": "Ending the night (pick one)"
     },
     {
      "ul": [
       "**After the *Lament*:** as the tug pulls away, every light on the dead yacht comes on at once. On the Vox, the singer: {{\"Thank you for bringing her home.\"}} Cut.",
       "**After the Pit:** the Grotflix feed freezes on the knockout. When it unfreezes, it isn't the fight. It's the singing room, and a hundred kneeling people, and one of them turns to look straight into the skull. Cut.",
       "**Quiet night:** back at the berth, a note has been slid under the hatch. Three notes drawn on it, and: \"Return what you took from the Deacon.\""
      ]
     },
     {
      "h": "After the session"
     },
     {
      "p": "Nothing to type: the Wednesday transcript run logs it. If you want to remember one thing, say it out loud at the table: which quests they took, what they did with Dask, who won the Pit, and whether Ironjaw got her son's message."
     }
    ]
   }
  ]
 },
 {
  "id": "s5",
  "n": 5,
  "title": "Session 5 — Doorbusters and the Free Vessel",
  "date": "2026-12-22",
  "pdf": "session-5-doorbusters-and-the-free-vessel.pdf",
  "sub": "GM run sheet · Party: Antonio Sopranius (Bard 6) and Garrus Rook (Eldritch Knight 6), with Captain Talia and the cousins Gaius, Silvian and Paulie on the ship (they come only if brought; you run them) · Prisoner: Dask · Ship: the *Reckoner's Due*, docked, broken drive · Money is Thrones (₮) only",
  "goals": [
   "Get out of the Pit: collect from Grubnatz, dodge Mikko's questions",
   "Shop for the Lament (void suits, medkits, Clarity tonics); roll for Morris",
   "Strip the Saint Ossian's Lament and beat Castor Vey (tick Who's here in ⚔ Encounter): drive, Ilsabet's log, the son's message"
  ],
  "sections": [
   {
    "id": "notes",
    "title": "Notes",
    "blocks": [
     {
      "p": "**How to use this:** it reads top to bottom in the order the night will probably go. Read-aloud text is in the tan boxes. Grey boxes are GM-only notes. Every enemy named in **bold** is in the app's Bestiary and already placed on its map. There are no statblocks in here on purpose."
     },
     {
      "ol": [
       "Before you start",
       "Opening: climbing out of the Pit",
       "Shopping",
       "The other districts, and the race for the yacht",
       "The *Saint Ossian's Lament*: what it is",
       "The *Lament*: room by room",
       "Boss fight: Castor Vey, the Founder",
       "Loot and rewards",
       "The tonic menu",
       "The other open quests",
       "Random events",
       "Vox, endings and table tools"
      ]
     }
    ]
   },
   {
    "id": "1-before-you-start",
    "title": "1 · Before you start",
    "blocks": [
     {
      "h": "Where we stopped"
     },
     {
      "ul": [
       "The party is **still standing in the pit** after ladder fight 1, surrounded by dead Gretchin. The ladder is down. You asked \"do you climb out?\" and the session ended. **Start right there.**",
       "The fight payout is **already on the sheets** (500 each, plus Garrus's 1,500 bet). Garrus has **2,611₮**, Antonio has **1,995₮**: **4,606₮** between them.",
       "**Grubnatz** (the tiny Ork bookie) still owes them **1,500₮** for poisoning Rokky's water. Rokky is dead. Nobody has caught them.",
       "They have won **1 of 10** Pit ladder fights. Fight 2 pays 1,000₮ each.",
       "Garrus has the **Salvage Writ**: Ironjaw's permission to strip the yacht, and a free tug ride out to it.",
       "**Nobody is assumed on the yacht.** Talia and the cousins only come if the players bring them (or you write Talia in). When the boss map is up, open **⚔ Encounter**, tick **Who's here**, and Castor and his waves scale themselves (section 7).",
       "Also in their bags: about 10,000₮ of Ashgrave IOUs (hard to sell), a servo motor (sellable), a Medi-stimm and a detox injector. Dask is tied up in the cargo bay with Paulie guarding him."
      ]
     },
     {
      "h": "The order the night will probably go"
     },
     {
      "table": [
       [
        "Time",
        "What",
        "Section"
       ],
       [
        "0:00–0:15",
        "Out of the Pit: the crowd, Grubnatz pays (badly), Rokky's coach asks questions, fight 2 is offered",
        "2"
       ],
       [
        "0:15–1:00",
        "Shopping and wandering. Roll for Morris the Magician at each new shop.",
        "3–4"
       ],
       [
        "1:00–2:45",
        "The *Saint Ossian's Lament* and the boss fight",
        "5–8"
       ],
       [
        "2:45–3:00",
        "Ending",
        "12"
       ]
      ]
     },
     {
      "p": "If they take Pit fight 2 tonight, the yacht may slip to next session. That's fine: end on the tug ride out (section 12)."
     },
     {
      "h": "Clocks to track"
     },
     {
      "ul": [
       "**Strand's race 0/4:** how close a rival merchant is to stripping the yacht first (section 4).",
       "**Mikko's suspicion 0/3:** how close Rokky's coach is to working out who poisoned him (section 2).",
       "Also running quietly: Ledgerer debt 0/8, Heat 0/6."
      ]
     }
    ]
   },
   {
    "id": "2-opening-climbing-out-of-the-pit",
    "title": "2 · Opening: climbing out of the Pit",
    "blocks": [
     {
      "read": "**Read aloud:** The ladder clangs back down. Above you the Pit is a wall of noise: Orks stamping on the bleachers, a Gretchin banging two pans together, somebody chanting \"GA-BA-GOOLS\" and getting it slightly wrong. As you climb, a camera-skull with a GROTFLIX sticker swoops in to film your faces. At the top, Gretchin medics are already wheelbarrowing the bits of the Horde of Horrors away. Kaptin Gitgrabba spreads his arms like he invented you."
     },
     {
      "h": "Gitgrabba offers fight 2"
     },
     {
      "p": "He says: {{\"Not bad for fresh meat! Da crowd likes ya. Da crowd never likes anyone.\"}} He offers **Pit fight 2, \"Squig Stampede\"**, either tomorrow night or right now. It pays **1,000₮ each**."
     },
     {
      "ul": [
       "If they say yes: load the map **\"Pit ladder 2: Squig Stampede\"**. Enemies: **6 Attack Squig** and **1 Bomb Squig**. The bomb squig is ticking. Nobody will say which one it is.",
       "Grubnatz won't take bets on them for fights 1 to 3 (\"too easy\").",
       "The Pit's medic heals them after fights 3, 6 and 8 (counts as a short rest, 50₮ each)."
      ]
     },
     {
      "h": "The Grotflix interview"
     },
     {
      "p": "A Gretchin with a megaphone and a clipboard runs up: {{\"Flappy Jacks! How does it feel? Who do you want next? Is it true you're an Inkwizitor?\"}} Whatever Antonio says plays on every screen in the Pit for a week. Then **Snazz Paulz**, the Ork influencer, shoves into the shot: {{\"Oi! Flappy Jacks! Ya beat some GROTS. I beat a GRANDAD. You an' me. Clip dat. Drink PRYME.\"}} This sets up a grudge match (he's Pit fight 5) whenever you want it."
     },
     {
      "h": "Grubnatz pays up (sort of)"
     },
     {
      "p": "A Gretchin runner takes them up a rope ladder to Grubnatz's private box: velvet cushions, a stolen chandelier, a very small Ork in a very big chair. {{\"Lovely work. LOVELY work. Fifteen hundred, as promised.\"}} He pushes over a stack of betting slips."
     },
     {
      "gm": "**The joke:** it isn't money. It's **1,500 in \"Bonus Bets\"** from his betting app, DraftSquigz. They can't be cashed. They have to be bet ten times over first, and only on long shots. He unrolls the terms and conditions across the whole floor."
     },
     {
      "p": "**How they get real Thrones:**"
     },
     {
      "ul": [
       "**Lean on him:** Persuasion or Intimidation, **DC 14**. Success: he pays the full 1,500₮ in cash. Fail by 5 or more: he pays 750₮ cash and the rest in Bonus Bets.",
       "**Antonio flashes the fake Inquisitor badge:** roll that check with advantage. Grubnatz is an Ork; he's not scared of the Inquisition, but he's scared of paperwork.",
       "**Antonio reads his mind** (telepathy, no roll): Grubnatz is terrified someone will connect him to the poisoned bottle. If they threaten to talk, he pays the 1,500₮ plus 500₮ more \"for your discretion\" on the spot. Side effect: he panics and tries to bribe Mikko too, badly (Mikko's suspicion +1).",
       "If they keep the Bonus Bets: they work as real bets on Pit side fights. A winning long-shot bet pays out in real Thrones."
      ]
     },
     {
      "h": "Who killed Da Stallion?"
     },
     {
      "p": "In the tunnel under the stands, **Mikko**, Rokky's old coach, is sitting on a bucket sniffing Rokky's water bottle. Rokky's Gretchin girlfriend **Adreen** is crying into a towel. Mikko stares at Garrus a little too long: {{\"Thirty years I been givin' dat kid water. I know what water tastes like.\"}}"
     },
     {
      "p": "Meanwhile every screen in the Pit is running a trailer: **WHO KILLED DA STALLION? A Grotflix Original True-Crime Series.** A Gretchin podcaster called **Gubbins** (\"Grotcast: Unsolved\") is interviewing anyone who'll stand still, including the party."
     },
     {
      "table": [
       [
        "Mikko's suspicion",
        "What moves it"
       ],
       [
        "Goes up 1",
        "They're seen going up to Grubnatz's box · they brag about the fight · Gubbins catches them lying on mic (his Insight beats their Deception) · someone has the bottle tested (the Pit medic does it for 100₮)"
       ],
       [
        "Goes down 1",
        "They pay for Rokky's funeral (300₮; Adreen remembers) · they steer Gubbins toward Grubnatz instead (Deception DC 13)"
       ],
       [
        "Hits 3",
        "One night, Mikko and Rokky's old crew jump them: **Ork Nob** (Mikko) and **4 Ork Boy**, on the map \"Footfall: the Spine and districts\" or \"The Pit\". Mikko gives up at half HP. He only wants to hear them say it."
       ]
      ]
     },
     {
      "p": "If they frame Grubnatz and it sticks, Gitgrabba throws him in a debtor's cage and the party can claim his private box as their \"fighters' suite\"."
     }
    ]
   },
   {
    "id": "3-shopping",
    "title": "3 · Shopping",
    "blocks": [
     {
      "h": "Their money"
     },
     {
      "table": [
       [
        "Where it comes from",
        "Thrones"
       ],
       [
        "On the sheets now",
        "4,606"
       ],
       [
        "Grubnatz, if they get cash",
        "+1,500 (maybe +500 more)"
       ],
       [
        "Pit fight 2, if they take it",
        "+1,000 each"
       ],
       [
        "Sell the servo motor to Granny Ferris (the Junk Tithe)",
        "+1,500"
       ],
       [
        "The Ashgrave IOUs (10,000 face value)",
        "Ledger House pays 2,500 · Granny Ferris 1,500 in goods · Factor Strand 3,500, but then he owns part of their debt"
       ]
      ]
     },
     {
      "p": "Repairs cost **6,000–8,000₮** if they skip the yacht job. Say that out loud if they're about to blow everything on a power sword."
     },
     {
      "h": "How to run a shop"
     },
     {
      "ul": [
       "GM screen → **Shops** tab → pick the shop → **📣 Show wares**. Stock is random each visit; prices stay put.",
       "**Haggling:** one Persuasion roll per item. DC 12 = 10% off. DC 16 = 20% off. Fail by 5 or more = the price goes up 10%.",
       "**Back rooms** (the good stuff): a bribe (50₮ for a doorman, 100–500 for the real thing), Intimidation, a fast story, or a favour.",
       "**The fake Inquisitor badge** gives advantage on talking their way into back rooms, **except** at Brass Uncle's and the Hacksaw Saint. Those two owners have met real Inquisitors. If Antonio tries it there, they turn hostile and Heat goes up 2.",
       "After about five minutes of browsing, roll a random event (section 11)."
      ]
     },
     {
      "h": "Morris the Magician (only by chance)"
     },
     {
      "p": "Each time they walk into a **new shop or district**, press **🎩** on the GM command bar. When he shows up:"
     },
     {
      "read": "A tall cabinet on squeaky wheels rolls out of a side passage that wasn't there a second ago. The door bangs open, purple smoke pours out, and then, after a long pause, a man in a powder-blue tuxedo with a hot-dish stain steps out. {{\"Ope! Didn't see ya there. The Great Morrisini, real quick, for one night only.\"}}"
     },
     {
      "p": "Do one bad magic trick, open his shop (Shops tab), and have **one player roll a d1000** for the party's free item. Everything else he sells costs too much. If attacked, he steps into the cabinet and vanishes. He leaves when they leave (💨)."
     },
     {
      "h": "Shop by shop"
     },
     {
      "p": "Running joke tonight: it's **Ascension Day sales week** on Footfall. Doorbusters, tariffs and subscriptions everywhere."
     },
     {
      "table": [
       [
        "Shop (district)",
        "What's going on tonight",
        "Worth buying (₮)"
       ],
       [
        "**Brass Uncle's Arms** (Bazaar of Hulls)",
        "Gun shop. \"BUY LOCAL. BUY BRASS.\" banner, aimed at his rival Strand. The fake badge fails here.",
        "Frag grenade 500 · Krak or plasma grenade 2,000 · Bolt pistol 2,500 · Hellgun 2,500"
       ],
       [
        "**Strand's \"MORE GUNS\"** (Bazaar of Hulls)",
        "No shop card: use Brass Uncle's stock at +30% \"because of Ork tariffs\". Also a lasgun for 1₮ that needs a 300₮-a-month \"activation subscription\". Strand shows up himself if they linger (section 4).",
        "Same guns, worse deal"
       ],
       [
        "**The Hacksaw Saint** (the Spine)",
        "Melee weapons and armour. ASCENSION DAY DOORBUSTER: one chainsword at half price when the doors open, 40 armed people in the queue (event 1 in section 11). 10% off for a good fight story (Performance DC 12). The badge fails here.",
        "Power sword 2,750 · Power axe 3,000 · Enforcer carapace 3,000"
       ],
       [
        "**Saints & Sundries** (next to the Shrine)",
        "Medicine. Acolyte Bram is selling \"Saint Ozzimpia's Blessed Drops\": {{\"You stop being hungry. Then you stop being.\"}} (Harmless, mostly.) He hums three notes. Every purchase comes with a free hymn charm: that's the cult recruiting.",
        "Medi-stimm 500 · Greater medi-stimm 1,500 · Combat stimm 800"
       ],
       [
        "**The Junk Tithe** (the Claw)",
        "Scrap and cybernetics. Granny Ferris's ration bars now come 7 to a box of 12 (\"same great taste\"). She buys the servo motor for 1,500.",
        "**Void suit 1,000** (good for the yacht) · Servo-skull 1,200 · Bionic eye 2,000"
       ],
       [
        "**Gaunt-Ghhul's Memory Stall** (Bazaar of Hulls)",
        "A bird-like alien trader. His back room costs memories, not money. His crystal hums near the hymn-book.",
        "Psy-focus 1,000 (good for Antonio)"
       ],
       [
        "**Wazbolt's Kustom Shop** (the Pit)",
        "Ork guns. His self-driving buggy got recalled (it drove itself into the Pit).",
        "Big shoota 1,500 · Ork 'eavy armour 800"
       ],
       [
        "**The Gilded Grox** (the Spine)",
        "Ma Ketta's bar. Rooms 20/100, stew 5, one rumour per drink (section 11).",
        "Information"
       ]
      ]
     },
     {
      "gm": "If they ask what to bring to a dead yacht, Talia says: {{\"Void suits, something for the dark, and a medkit. And don't drink anything you find.\"}}"
     }
    ]
   },
   {
    "id": "4-the-other-districts-and-the-race-for-t",
    "title": "4 · The other districts, and the race for the yacht",
    "blocks": [
     {
      "h": "Strand's race (0/4)"
     },
     {
      "p": "**Factor Iolo Strand** is a rich rival merchant who also wants the yacht's drive. Every stop they make in town before heading to the yacht (a shop, a bar, a long conversation), tick this once. Or tick it about every 45 real minutes."
     },
     {
      "table": [
       [
        "Ticks",
        "What happens"
       ],
       [
        "1",
        "Oskar (the dock clerk) Voxes: Strand's shuttle is fuelled and ready."
       ],
       [
        "2",
        "Oskar Voxes: Strand's shuttle just left for the yacht. Nix's price goes up 200₮ (section 6)."
       ],
       [
        "3",
        "Strand's men are already aboard. The Strand ambush happens for sure (section 6, the Promenade)."
       ],
       [
        "4",
        "Strand's men have the drive half out. The party has to talk, pay or fight to get it back. If they still don't go, it's gone by morning."
       ]
      ]
     },
     {
      "p": "Send Oskar's first Vox (\"the tug's yours at first shift\") as soon as they leave the Pit."
     },
     {
      "h": "Where else they might go"
     },
     {
      "table": [
       [
        "Place",
        "What's there tonight"
       ],
       [
        "The Claw (docks): Ironjaw",
        "Dockmaster Ironjaw is in her crane cabin watching the dark yacht through a scope. {{\"Writ's good. Tug's fuelled. Stop shopping.\"}} The bank's debtors hang in cages overhead; they can upgrade to \"Cage+\" (a little roof) for 10₮ a day."
       ],
       [
        "Bazaar of Hulls",
        "Brass Uncle and Strand are shouting at each other across the street through megaphones. If Strand is there, he offers to buy their IOUs (3,500₮) and, very politely, their whole debt."
       ],
       [
        "Ledger House (the bank)",
        "Auditor Venn and the bank's new **Pay-in-Four** plan: split any debt into four interest-free payments, with one of your organs as collateral per payment. There's a menu. There's a queue. Venn buys the IOUs at 2,500₮."
       ],
       [
        "Shrine of the Last Light",
        "Mother Sabine, a barefoot girl called Ennie who hums, and the congregation humming three notes perfectly in tune. Nobody taught them (section 10)."
       ],
       [
        "Flophouse Row",
        "Guard work, 100₮ a day. A smiling recruiter running a job-interview scam (event 5 in section 11)."
       ],
       [
        "The Hush (the dark lower decks)",
        "A night market. One stall sells old bottles of the yacht's tonic: {{\"See like a Navigator! Only slightly used!\"}} It's a teaser for the yacht. Anyone who drinks one: Con save DC 13 or 1 Insanity, and they hear singing for an hour."
       ],
       [
        "Wall of Names",
        "Attar Soloket, a blind fortune-teller, reads stars for 300₮ (section 10)."
       ]
      ]
     }
    ]
   },
   {
    "id": "5-the-saint-ossian-s-lament-what-it-is",
    "title": "5 · The Saint Ossian's Lament: what it is",
    "blocks": [
     {
      "h": "The short version"
     },
     {
      "p": "It's BioShock's Rapture on a space yacht. **Patriarch Castor Vey** is our Andrew Ryan: a 200-year-old billionaire who got sick of taxes, priests and the Emperor, so he turned his family's luxury yacht into a floating private nation for the ultra-rich. No taxes, no church, no government, only \"merit\", and he decided what merit was. The richest people in the region paid **50,000₮ each** to move aboard."
     },
     {
      "p": "Then he sold them **Clarity**: a glowing violet tonic that gives you powers (it's our plasmids). It's made from the blood of his own granddaughter, **Ilsabet**, the ship's Navigator. (A Navigator is a rare mutant ship-pilot with a third eye in the forehead that can see through the Warp. Their blood is priceless.) The guests drank and drank. It drove them mad. The party never stopped."
     },
     {
      "p": "**And Castor is still aboard, alive,** watching through floating camera-skulls and talking to the party over the ship's speakers the whole way in, like Ryan does."
     },
     {
      "h": "The truth (GM only)"
     },
     {
      "ul": [
       "**Ilsabet is dead, and Castor killed her.** A messenger from the Lord-Captain (Oriel, the campaign's villain behind the singing cult) offered Castor \"a market that never ends\" if the yacht flew toward the singing in deep space. Ilsabet, the only one who could steer, refused. Castor cut her throat himself. Without a pilot the yacht drifted out of the Maw and ended up at Footfall.",
       "Her log book is in her lap. It proves the Ashgrave family's own pilot was murdered last year too, and it holds the **next clue to the star map** the party is piecing together.",
       "The guests who drank the most are **Third-Eye Prodigies** (a third eye forced its way open). The rest are **Gilded Revellers**, still in their party masks, still at the party.",
       "**Little Sisters → Vial-Cherubs.** When one granddaughter couldn't bleed enough, Castor bought orphan children out of the bank's debtor cages and wired them up to drain leftover tonic out of the guests, dead or alive.",
       "**Big Daddies → Void-Wardens.** Each child is guarded by a **Void-Warden**: one of the yacht's old hull-repair divers, sealed into his brass diving suit forever. It only cares about its child.",
       "**Crowmother Nix**, a scavenger captain, was paid by Strand to strip the yacht first. Two of her crew died in the tonic bar. Two are hiding in the cargo hold. She's on her own ship outside, too scared to go in.",
       "**Ironjaw's son:** the ship's radio log holds a 20-year-old distress call from a scout ship, the *Hesper's Due*, signed by **Lt. Cael Mabrenn**. That's her son."
      ]
     },
     {
      "h": "What it looks and sounds like"
     },
     {
      "ul": [
       "**Looks:** Art deco in gold and black marble. Frost on everything. Every saint statue has been chiselled off and replaced with a statue of Castor, chin up, pointing at the future. Champagne glasses frozen to the tables.",
       "**Banners everywhere:NO TITHE · NO PRIEST · NO THRONE.** · **A FOUNDER CHOOSES. A SERVITOR OBEYS.** · **WHAT YOU EARN, YOU KEEP.**",
       "**Sounds:** a big-band record looping somewhere. Polite laughter from empty rooms. A deep groan through the hull like a whale: that's a Void-Warden walking. A little girl humming.",
       "**Money:** loose **Thrones** everywhere. The rich dropped them like litter. Each room has **1d6 × 10₮** on the floor if anyone bothers to pick it up. Let them.",
       "**Brochures** on every table: {{\"FOUNDING MEMBERSHIP: 50,000₮. Leave the Imperium behind. Oxygen not included.\"}}",
       "**Castor's recordings**: brass plaques with his face on them play his old speeches when touched (below). Separately, the live Castor cuts in over the speakers; those are loaded as Vox."
      ]
     },
     {
      "h": "Castor's voice (play him as Andrew Ryan)"
     },
     {
      "p": "Smooth, proud, completely sure he's the hero. He never shouts until phase 2 of the boss fight. Lines to steal:"
     },
     {
      "ul": [
       "{{\"Is a Navigator not entitled to the sight of his own eye? No, says the Ecclesiarchy, it belongs to God. No, says the Throne, it belongs to the Imperium.\"}}",
       "{{\"I chose something different. I chose the free vessel.\"}}",
       "{{\"A Founder chooses. A servitor obeys.\"}} (He says this every time someone does what he asks.)",
       "His tic: he asks for everything with {{\"if you'd be so good.\"}} If anyone points out that they did what he asked, he smiles."
      ]
     },
     {
      "h": "The five recordings (brass plaques, one per area)"
     },
     {
      "ol": [
       "**Airlock:** {{\"Welcome, Founder. You've left behind the tax man, the priest and the Throne itself. Aboard the free vessel, what you see, you own. And you, my friend, are going to see so much.\"}}",
       "**Promenade:** {{\"They asked me, 'Castor, who'll scrub the toilets on a ship full of geniuses?' I said the market will provide. It did. Servitors. Very affordable ones.\"}}",
       "**Tonic bar:** {{\"One sip of Clarity and you see as a Navigator sees. A little nosebleed is the price of vision. Side effects may include humming.\"}}",
       "**Engine room:** {{\"Some call our little helpers 'children'. I call them the youngest entrepreneurs in the galaxy. Every one of them is paying off a debt. That's freedom.\"}}",
       "**Outside the sanctum:** {{\"Ilsabet refuses to steer for the voice. Ungrateful. Everything she has, I gave her. Everything I have... well. She gave me that.\"}}"
      ]
     }
    ]
   },
   {
    "id": "6-the-lament-room-by-room",
    "title": "6 · The Lament: room by room",
    "blocks": [
     {
      "p": "**Map:** Map → Footfall locations → **\"The Saint Ossian's Lament (derelict yacht)\"**. Tick **\"Place the planned enemies\"** and everyone below drops into their rooms, hidden where noted."
     },
     {
      "h": "The tug ride out"
     },
     {
      "p": "Ironjaw drives the tug herself, chewing on a bolt. She takes them as far as Nix's ship and no further: {{\"Somebody has to keep the engine warm. I've heard that song before.\"}}"
     },
     {
      "read": "**Read aloud:** The *Saint Ossian's Lament* hangs at the edge of the station's lights like a ballroom someone threw into space. A long hull of gold and black glass, sunburst fins, and on the prow, where a saint used to be, a smug old man carved in brass, pointing at the stars. Every window is dark except the dome on top, where a violet light pulses slowly, like breathing. As the tug pulls close, every speaker on your suits crackles, and a warm, very pleased old voice says: *\"Welcome, Founder.\"* Clamped to the yacht's side is a scavenger ship with its lights off, and clamped to that, swinging gently, a little brass ball with portholes and a hand-painted sign: WRECK TOURS · NIX'S HAUNTED EXPERIENCE · NO REFUNDS."
     },
     {
      "p": "If they fly their own broken ship over instead: Talia rolls Piloting DC 12, or the drive coughs (+300₮ to the repair bill)."
     },
     {
      "h": "Room 1 · Nix's ship (talk, pay or fight)"
     },
     {
      "p": "**Crowmother Nix** calls them on the Vox: {{\"Morning, sweethearts. Salvage law is whoever's still breathing. Problem is, the old man in there is still breathing. Not sure he should be.\"}}"
     },
     {
      "p": "She wants to get paid and get away from this ship. She'll tell them for free that her crew went quiet after the singing started, and that \"the rich man\" is paying her. Here are their options:"
     },
     {
      "table": [
       [
        "They…",
        "Roll",
        "What happens"
       ],
       [
        "Pay her off",
        "None",
        "400₮ (600₮ if Strand's race is at 2 or more). She takes it and leaves. She hands over the deck plans: advantage on the first search roll aboard."
       ],
       [
        "Talk her into it",
        "Persuasion DC 15",
        "Same as paying, for free. On a fail she wants 600₮."
       ],
       [
        "Antonio flashes the fake Inquisitor badge",
        "Deception DC 13, with advantage (she believes it instantly; she's a criminal)",
        "**Success:** she panics, apologises, gives them the deck plans for free, AND hands over **Strand's work order**: a signed paper where Strand pays her 2,000₮ to strip the drive. That paper is leverage: show it to Ironjaw and she fines Strand and gives the party a 500₮ finder's fee; or show it to Strand and he pays 1,000₮ to get it back and stops racing them (Strand's race freezes). **Fail:** she laughs, says \"Nice wallet, grandpa,\" and her price goes up 200₮."
       ],
       [
        "Insult her or attack",
        "Fight",
        "**Crowmother Nix** and **4 Rustcrow Scavenger** fight from her ship. Nix gives up at half HP and offers the deck plans to stop."
       ]
      ]
     },
     {
      "p": "She also warns them, whatever they choose: {{\"The big brass ones won't touch you if you don't touch the little girls. Whatever you do.\"}}"
     },
     {
      "p": "**The tour pod:** if they ask about the brass ball, she gets defensive: {{\"It's a premium experience. They signed a waiver. It mentions death thirty-seven times. I counted.\"}} Four rich tourists paid 2,000₮ each to go in nine hours ago. Three are alive and barricaded in the radio room (room 5): **Percival Strand** (Factor Strand's 19-year-old nephew), **Junia Quill** (a banker's niece) and **Tobble Wrent**, who has narrated everything to a recorder for his followers. The fourth tourist is dead in the tonic bar, smiling."
     },
     {
      "h": "Room 2 · The boarding tube and airlock"
     },
     {
      "p": "Frost on the walls. Big-band music ahead. Antonio hears three notes underneath it. Recording 1 plays at the airlock. A camera-skull with a gold sunburst on its forehead floats down to look at them, and Castor speaks live for the first time (Vox \"Castor 1\")."
     },
     {
      "h": "Room 3 · The Founder's Promenade (fight)"
     },
     {
      "p": "A long gold hallway. Toppled brass statues of Castor, frozen champagne, Thrones on the floor, masked party guests slumped in deck chairs."
     },
     {
      "ul": [
       "**Four of the guests are alive:4 Gilded Reveller**, hidden on the map, pretending to be corpses. Perception DC 13 spots one breathing. When the party is halfway down the hall, they spring up giggling: {{\"Are you new money? You smell like new money.\"}}",
       "They fight with broken champagne glasses and tiny gold pistols, and teleport short distances when hurt.",
       "**Trick:** anyone who shouts one of the banner slogans at a reveller (Deception DC 12) makes it stop and applaud for a round.",
       "Recording 2 is on the wall. After the fight, Castor 2 plays.",
       "If Strand's race hits 3, Strand's men show up here (below)."
      ]
     },
     {
      "h": "Room 4 · The mirror salon and tonic bar (shop)"
     },
     {
      "p": "Velvet couches. Two dead scavengers and a dead tourist sit facing a long mirror, smiling. Recording 3 is behind the bar."
     },
     {
      "ul": [
       "**The Clarity vending machine still works**, and it takes Thrones. It's a shop in the app: GM screen → Shops → **\"The Clarity Bar (vending shrine)\"**. Nine tonics, each a one-use spell (section 9). With each sale, it says something in Castor's voice: {{\"An excellent investment.\"}}",
       "Smashing it open instead: Athletics DC 15. It's loud (it wakes anything left in the Promenade), and they get 1d4 random tonics.",
       "**Optional fight:1 Third-Eye Prodigy**, hidden on the map. It's Castor's grandson, **Corvin Vey**, holding a party for the corpses. He wears a gold Founder's pin. Skip him if the night is running long."
      ]
     },
     {
      "h": "Room 5 · The radio room"
     },
     {
      "p": "The three tourists are barricaded in here; Tobble is narrating (\"Day nine. The rich kid has started crying again.\"). The ship's radio log is here: it holds Ironjaw's son's last message. They find it automatically if they search the room and mention her son; otherwise Investigation DC 12. The text is in section 8."
     },
     {
      "h": "Room 6 · The cargo hold"
     },
     {
      "p": "**2 Rustcrow Scavenger** are behind a wall of crates, and they shoot at anything that moves. Talk them down: Persuasion DC 12. They surrender easily and just want to go home. There's a case of real yacht wine here (200₮)."
     },
     {
      "h": "Room 7 · The engine room: the Void-Warden and the little girl"
     },
     {
      "read": "**Read aloud:** Something groans through the deck plates, low and long, like a ship about to break. Then you see it: eight feet of riveted brass diving suit, three glowing amber portholes for a face, a huge drill where its right hand should be. It isn't looking at you. It's watching a little girl in a stained party dress who is kneeling beside a dead man with a long brass needle, humming, drawing violet light out of him into the glass tank on her back. She looks up. {{\"Mister Warden, look. More sleepy guests.\"}}"
     },
     {
      "p": "On the map: **1 Void-Warden** (the Big Daddy) and **1 Vial-Cherub** (the Little Sister). Recording 4 is on the wall. Castor 3 plays when they arrive."
     },
     {
      "ul": [
       "**The Warden ignores them** unless they get in its way, threaten the girl, or attack it. They can sneak past (Stealth DC 12) or simply walk past slowly.",
       "**The moment the girl is hurt or grabbed**, the Warden goes berserk: it charges, drills, and fights to the death. It's the toughest normal enemy on the ship. Let them see that before they decide.",
       "The drive is behind the pair, so sooner or later they have to deal with them."
      ]
     },
     {
      "gm": "**The choice (once the Warden is down, or she's alone): rescue or harvest.**"
     },
     {
      "ul": [
       "**Rescue her:** calm her with Persuasion or Medicine DC 13, or Garrus uses Healing Hands on her (automatic) and the violet drains out of her eyes. She falls asleep and wakes up as a normal, terrified eight-year-old called **Pim**. If the Warden is still alive, it kneels beside her and stays there, harmless. Ironjaw takes her in. Rewards: **Heroic Inspiration for everyone in the room**, and next session Pim brings them a present she found aboard: one random Clarity tonic. The bank also sends a letter saying Pim is their property and the party owes 300₮ for her. (Pay it, argue it, or let Antonio handle it.)",
       "**Harvest her:** drain her tank into **two Vials of Pure Clarity**, one for each of them (or one to fight over). Each is a **random permanent gift** for whoever drinks it (section 8). Pim doesn't wake up. Everyone in the room saw it happen. Talia hears about it either way and won't speak to whoever did it until the next long rest."
      ]
     },
     {
      "h": "Stripping the drive (~1 hour in the game)"
     },
     {
      "p": "Once the engine room is safe, they pull the drive. They need **3 successes before 2 failures**, using any mix of:"
     },
     {
      "ul": [
       "**Athletics DC 13:** haul the heavy core out.",
       "**Tinker's tools or Intelligence DC 14:** disconnect it safely.",
       "**Investigation DC 12:** find the coolant shut-off. Advantage if they brought Dask (he knows drives; he's the one who sabotaged theirs).",
       "Each cousin can help once (gives advantage)."
      ]
     },
     {
      "p": "**Success:** the drive comes out clean. **Two failures:** it comes out damaged; repairs are still free, but their ship flies at half speed until a 500₮ fix. Each failure is loud: Castor knows they're coming, and his guards are already standing when they reach the sanctum."
     },
     {
      "p": "While they work, Castor talks: {{\"Careful with that. It's worth more than both of you. I've seen your accounts.\"}}"
     },
     {
      "h": "Strand's men (if his race hits 3, or they're slow or loud)"
     },
     {
      "p": "A sleek shuttle clamps onto the Promenade. **4 House Trooper** in cream and gold walk out. Strand on the Vox: {{\"Gentlemen. I have a permit that says this is mine. Shall we not be tiresome about it?\"}}"
     },
     {
      "ul": [
       "Ironjaw's Salvage Writ beats Strand's permit, on paper. Persuasion or Intimidation DC 14 makes the troopers wait for orders. The fake badge works on the troopers, but not on Strand.",
       "If they rescued his nephew Percival, Strand withdraws through gritted teeth: {{\"Do give my nephew back. I'll... consider us even.\"}}",
       "If they showed him his own work order (room 1), he leaves without a fight.",
       "If it comes to a fight, it's in the Promenade, and the troopers retreat to their shuttle at half strength. Castor watches on his skulls and claps: {{\"Competition! Marvellous!\"}}"
      ]
     }
    ]
   },
   {
    "id": "7-boss-fight-castor-vey-the-founder",
    "title": "7 · Boss fight: Castor Vey, the Founder",
    "blocks": [
     {
      "p": "Castor 4 plays at the sanctum door (\"Come up, gentlemen. I've poured two glasses.\"), followed by recording 5."
     },
     {
      "read": "**Read aloud:** The sanctum is round, under a dome of black glass, and it's the only warm room on the ship. Gold everywhere. Racks of glowing violet bottles. Brass pipes run down from the dome into huge glass vats of tonic along the walls. On the pilot's throne sits a young woman with a cloth tied over her forehead and her throat cut. On the balcony above her, a tall, handsome old man in a gold smoking jacket is pouring two glasses of amasec. {{\"Gentlemen. Sit. You've done very well, and I respect that. So let's talk like adults. Let's talk like businessmen.\"}}"
     },
     {
      "h": "Before the fight: his offer"
     },
     {
      "p": "He offers them Founding Membership, 50,000₮ each (he doesn't have it), the drive as a gift, and a share of \"the market that never ends\", if they fly the yacht toward the singing for him."
     },
     {
      "ul": [
       "Antonio reading his mind, or Insight DC 14: he means every word, and he has already decided to kill them afterward.",
       "If they somehow agree: if Talia or a cousin is there, they draw on him. If it's just the two of them, Castor toasts them, and Ilsabet's corpse on the throne starts to sing.",
       "If they ask about Ilsabet, he admits it proudly: {{\"She was a shareholder who refused to vote. I simply... bought her out.\"}}"
      ]
     },
     {
      "h": "Who's coming, and how hard it is"
     },
     {
      "p": "The fight was built for the **whole crew** (Antonio and Garrus at 6, Talia at 7, three cousins at 5), but nobody has to come. In the GM screen, open **⚔ Encounter** on the sanctum map and tick who's actually there. The app works out how strong that group is and sets Castor up before you place him. If he's already placed, ticking a box rescales him. Damage already taken is kept, and hidden revellers are added or removed. **− Harder** and **Easier +** nudge it one step."
     },
     {
      "table": [
       [
        "Step (the app picks it)",
        "Typical group",
        "What changes"
       ],
       [
        "**As written**",
        "Everyone",
        "Castor 165 HP, 3 legendary actions. 2 revellers and a Prodigy. The Gala Goes On twice. The Void-Warden can join."
       ],
       [
        "**Reduced**",
        "Antonio, Garrus and the cousins (no Talia)",
        "Castor 140 HP. Everything else as written."
       ],
       [
        "**Light**",
        "Antonio, Garrus and Talia, or one cousin",
        "Castor 115 HP, 2 legendary actions. 1 reveller, no Prodigy. The Gala Goes On once. No Void-Warden."
       ],
       [
        "**Minimal**",
        "Antonio and Garrus alone",
        "Castor 85 HP, 1 legendary action, 1 Legendary Resistance. Gaze 4d8 at DC 15, and no Founder's Address. No revellers at all, and no Warden. Still dangerous: one bad Gaze drops someone."
       ]
      ]
     },
     {
      "p": "Why it matters: as written, Castor deals about 30 damage a round, and his Gaze hits about 27. Antonio has 48 HP and Garrus has 53. The Void-Warden earlier, in the engine room, is fine for just the two of them, because it only fights if they touch the girl."
     },
     {
      "h": "Who's in the fight"
     },
     {
      "ul": [
       "**Patriarch Castor Vey, the Founder** (the boss), hidden on the map until they enter.",
       "**2 Gilded Reveller**, his bodyguards. More can rise from the corpses during the fight (his room trick, below), up to 4 total.",
       "If the Void-Warden is still alive and they left it alone, Castor calls it in at the start of round 3: {{\"Staff meeting! If you'd be so good.\"}}"
      ]
     },
     {
      "h": "Phase 1: the gentleman (until he's at half HP)"
     },
     {
      "ul": [
       "He stays up on the **balcony** (half cover) and fights with his cane and a gold laspistol.",
       "**His shield halves all damage from guns**, so somebody has to get up there: take the stairs, climb (Athletics DC 12), or Misty Step.",
       "Every turn he uses a bonus action to talk someone down (disadvantage on their next attack against him): {{\"Think of the margins, son.\"}}",
       "His **legendary actions** (3 per round, used at the end of other creatures' turns): hit back with the cane; order a reveller or the Warden to move and attack (\"Staff meeting\"); or, for 2 actions, give a short speech that deals psychic damage to everyone near him and stops them from using reactions (Founder's Address)."
      ]
     },
     {
      "h": "Phase 2: the third eye (when he drops to half HP)"
     },
     {
      "ul": [
       "He drinks the last bottle of Ilsabet's blood (heals 2d10), rips the cloth off his forehead, and his own third eye opens. His gun shield shorts out.",
       "New attack: **Navigator's Gaze**, a 30-foot cone of psychic damage (Wisdom save DC 17). Anyone who fails badly is stunned for a turn.",
       "He teleports up to 30 feet every turn.",
       "He drops the gentleman act: {{\"Do you know what I SEE? I see the price of you. It isn't much.\"}}",
       "Antonio hears the cult's voice under the singing as the eye opens: {{\"Welcome, guests. We kept your room.\"}} Wisdom save DC 12 or 1 Insanity.",
       "The eye looks at Garrus a heartbeat longer than anyone else. {{\"Oh. Interesting.\"}} Don't explain it."
      ]
     },
     {
      "h": "Room tricks (lair actions, once per round on initiative 20)"
     },
     {
      "p": "Pick one each round:"
     },
     {
      "ul": [
       "**Tonic mist:** the pipes spray violet mist on a 20-foot square. Con save DC 14 or poisoned for a turn, and they hear the singing.",
       "**Lights out:** the room goes dark until the next round. Castor can still see.",
       "**The party goes on:** two Gilded Revellers rise from the corpses at the edge of the room (4 total at most)."
      ]
     },
     {
      "h": "Things the players can use"
     },
     {
      "ul": [
       "**The tonic vats** (the red hazard squares along the dome) can be shot. Each one bursts in a 10-foot radius: Con save DC 13 or 2d6 poison and poisoned. If Castor is next to one when it bursts, his gun shield shuts off early.",
       "**The balcony** gives half cover to whoever is up there.",
       "**The throne** holds Ilsabet's body and her log book."
      ]
     },
     {
      "h": "Ending it"
     },
     {
      "ul": [
       "At 20 HP he begs and offers everything: the code to his private vault (4,000₮ real Thrones), his gold pin, his cane. He's lying that the vault is unguarded: 2 Gilded Reveller are inside.",
       "Killing him in the middle of his last speech is very satisfying. Let them.",
       "If they take him alive to Ironjaw, she hangs him from a dock crane by morning, and the bank sells tickets."
      ]
     }
    ]
   },
   {
    "id": "8-loot-and-rewards",
    "title": "8 · Loot and rewards",
    "blocks": [
     {
      "h": "Weapons and items (all in the app)"
     },
     {
      "p": "Give them from the GM screen (**Give items**, search the name). Each one has full rules on its Codex card."
     },
     {
      "table": [
       [
        "Item (search this name)",
        "From",
        "What it does (short)",
        "Sells for"
       ],
       [
        "**The Founder's Cane** (very rare power weapon)",
        "Castor",
        "+2 to hit and damage, 1d8 bludgeoning, ignores armour resistance, stops reactions. Once per short rest, when someone next to you misses you, strike back for an extra 2d6 lightning.",
        "16,000"
       ],
       [
        "**Founder's gilded laspistol** (very rare pistol)",
        "Castor",
        "+2 to hit and damage, 2d6, +2 more to hit if you didn't move. Once per long rest, a hit can charm the target for a turn.",
        "15,000"
       ],
       [
        "**Castor's gold Founder's pin**",
        "Castor",
        "Opens any Vey family door. Once per long rest, advantage on Persuasion or Deception with a rich person.",
        "800"
       ],
       [
        "**Void-Warden breaching auger** (rare two-handed)",
        "Void-Warden",
        "2d6 piercing drill. A hit can grab the target and keep drilling it (1d6 each turn).",
        "6,000"
       ],
       [
        "**Hull-rivet gun** (rare)",
        "Void-Warden",
        "2d6 piercing, 60 ft. Slows the target; next to a wall, it nails them to it.",
        "5,500"
       ],
       [
        "**Vial-Cherub syringe-staff**",
        "Vial-Cherub",
        "1d6 reach weapon that can poison.",
        "900"
       ],
       [
        "**Gala derringer**",
        "Any reveller",
        "A tiny hidden two-shot pistol.",
        "500"
       ],
       [
        "**Clarity tonics**",
        "Vending machine, or 1–2 on a Prodigy",
        "One-use spells (section 9)",
        "750 / 1,250"
       ],
       [
        "**Vial of Pure Clarity** ×2 (Legendary)",
        "Harvesting the girl",
        "Random permanent gift (below)",
        "Unknown"
       ]
      ]
     },
     {
      "h": "The Vial of Pure Clarity (two in the world)"
     },
     {
      "p": "Give the vials from the GM screen (**Give items**, \"Vial of Pure Clarity\"). Nobody knows what one is worth: no shop stocks it, and any buyer's offer is a guess. The vial sits in the **Stims** tab of the sheet. When a player presses **Use**, the app rolls a d20 for a permanent gift. A gift they already have (darkvision from their species, a skill they're trained in, poison resistance) is rerolled automatically, so no vial is wasted."
     },
     {
      "ul": [
       "Both of you get a toast with the result. On your GM screen a purple card appears bottom-left. **🎲 Reroll** it, pick a different gift from the list, or **✓ Confirm** it.",
       "Confirming writes it onto their sheet. Ability scores, speed, max HP, saves and skills change for real, and every gift is added to their features text. Then a full-screen reveal plays on their screen, with a sound."
      ]
     },
     {
      "table": [
       [
        "d20",
        "Gift",
        "What it does"
       ],
       [
        "1",
        "**Warp-Quick**",
        "+3 to your initiative rolls. You move a heartbeat before anyone else."
       ],
       [
        "2",
        "**Iron Gut**",
        "Resistance to poison damage, and advantage on saving throws against being Poisoned."
       ],
       [
        "3",
        "**Shadow of the Gala**",
        "Proficiency in Stealth."
       ],
       [
        "4",
        "**Not Today**",
        "Once per long rest, when you drop to 0 HP but aren't killed outright, you drop to 1 HP instead."
       ],
       [
        "5",
        "**Navigator's Gift**",
        "They choose any level 3 power on their Spells tab (a dropdown appears there). They can cast it once per long rest without a slot, and it never risks Perils of the Warp."
       ],
       [
        "6",
        "**Violet Sight**",
        "Darkvision 60 ft. Your pupils glow faint violet in the dark."
       ],
       [
        "7",
        "**Warp-Sight**",
        "Blindsight 10 ft: you perceive anything within 10 ft, invisible or not, even blind."
       ],
       [
        "8",
        "**Navigator's Glimpse**",
        "Once per long rest, as a bonus action, you gain truesight 60 ft for 1 minute."
       ],
       [
        "9",
        "**Fleet of Foot**",
        "Your walking speed increases by 5 ft."
       ],
       [
        "10",
        "**Tonic-Hardened**",
        "Your max HP increases by your level, and by 1 more every level you gain."
       ],
       [
        "11",
        "**Iron Mind**",
        "Proficiency in one saving throw you lacked."
       ],
       [
        "12",
        "**Clarity of Sight**",
        "Proficiency in Perception."
       ],
       [
        "13",
        "**Read the Room**",
        "Proficiency in Insight. You see the price of people."
       ],
       [
        "14",
        "**Psychic Callus**",
        "Resistance to psychic damage."
       ],
       [
        "15",
        "**Unshaken**",
        "Advantage on saving throws against being Frightened."
       ],
       [
        "16",
        "**Whisper-Link**",
        "Telepathy 30 ft: you can speak mind to mind with any creature that knows a language."
       ],
       [
        "17",
        "**Warp Step**",
        "Once per long rest you can cast Misty Step without a slot or components."
       ],
       [
        "18",
        "**Foresight Flinch**",
        "Once per long rest, when you fail a saving throw, you can reroll it and must use the new roll."
       ],
       [
        "19",
        "**Ever-Awake**",
        "You can't be surprised while you're conscious."
       ],
       [
        "20",
        "**The Market Provides**",
        "+2 to one of their six ability scores (Str, Dex, Con, Int, Wis or Cha), picked at random among those under 19, max 20. You can switch it to another ability on your GM card before confirming. The jackpot."
       ]
      ]
     },
     {
      "p": "No price beyond Pim. Their eyes catch the light violet for a moment when the gift lands."
     },
     {
      "h": "Other rewards"
     },
     {
      "ul": [
       "**Free repairs** for their ship (Ironjaw's crew fits the drive in 3 days) and **a free month of docking**.",
       "Loose Thrones from the rooms (1d6 × 10 per room), the vault (4,000₮), throne fittings (600₮ to Granny Ferris), a case of real wine (200₮), and Ilsabet's ring (her family seal: a clue first, money second).",
       "**The star-map clue** from Ilsabet's log, and Ironjaw's son's coordinates (she'll want to go there someday).",
       "**Ironjaw's friendship:** from now on she warns them whenever someone asks about their ship.",
       "**The tourists:** saving Junia Quill knocks 1 off their bank debt clock. Saving Percival means Strand owes them a favour. Tobble's recording makes them famous for a day (advantage on one Persuasion roll on Footfall). Kettle, the tour pod's pilot, will sell them the pod for 300₮."
      ]
     },
     {
      "h": "What they read (read these out)"
     },
     {
      "p": "**Ilsabet's log** (in her lap; it's in pilot's code: Investigation DC 14, or Talia helps):"
     },
     {
      "read": "\"Day 311. The Lord-Captain's man came aboard at Port Wander with a letter in the old handwriting. He asked for the Ashgrave route. I told him the Ashgrave pilot took that route to his grave. He smiled and said, 'Yes. He did.'\"\n\"Day 318. Something is singing past the Maw. Grandfather says the guests love it. My eye won't close. The verse in the letter is a course: seventh light, three to the dark. At the hundred and twelfth, the Singer waits, under an eye that never blinks.\"\n\"Day 320. The Lord-Captain's man has promised Grandfather a market that never ends. He wants me to steer for the singing star. I won't. If you're reading this, I didn't.\""
     },
     {
      "p": "This is the next piece of the star map: **\"under an eye that never blinks\"**. Put next to the hymn-book's verse, it gives the first full leg of a route. When Garrus touches the log, he feels the same faint pull from the Warp he felt from the hymn-book."
     },
     {
      "p": "**The radio log** (room 5):"
     },
     {
      "read": "\"Scout ship Hesper's Due, Lieutenant Cael Mabrenn. Position follows. We've found the source of the singing. It's not a signal. It's a voice. It's beautiful. We're following it in. Tell Mother I'm sorry. Tell her I'll be home for—\" (static)"
     },
     {
      "h": "Back to Ironjaw"
     },
     {
      "p": "The drive goes on the tug. If Garrus gives her the message, play it quiet. She reads it twice. {{\"Get out of my office.\"}} Later that night a bottle of real amasec shows up at their ship (the Vox is loaded)."
     },
     {
      "h": "If they skip the yacht or sell out"
     },
     {
      "ul": [
       "**Sell the drive to Strand:** 3,000₮. Ironjaw hears within a day; no free repairs, no free docking, full price forever.",
       "**Pay Nix to fetch the drive for them:** 1,000₮ on top of her fee. They miss the logs, and Castor is still out there (he'll be back with a new yacht and a new sales pitch).",
       "**Take Castor's deal:** any crew there draw on him themselves. If they really go through with it, it's a campaign-changing betrayal: stop and talk about it.",
       "**Never go:** Strand strips it in 3 days. Tobble's last recording shows up for sale in the night market. Repairs cost 6,000–8,000₮."
      ]
     }
    ]
   },
   {
    "id": "9-the-tonic-menu",
    "title": "9 · The tonic menu",
    "blocks": [
     {
      "p": "Sold by the vending machine in the tonic bar (room 4), for Thrones. In the app: Shops → **The Clarity Bar (vending shrine)**. After the yacht, the night market in the Hush sells one random tonic at 1,000₮ each visit."
     },
     {
      "p": "**How a tonic works:** drink it as a bonus action. Within the next minute, cast its spell once as an action (no components; save DC 15, spell attack +7). Afterward roll a d20: on a 1, gain 1 Insanity and hear three notes for an hour."
     },
     {
      "table": [
       [
        "Tonic",
        "Spell",
        "Level",
        "What it does",
        "Price"
       ],
       [
        "Spark",
        "Lightning Bolt",
        "3",
        "100-ft line, 8d6 lightning, Dex save for half",
        "750"
       ],
       [
        "Kindle",
        "Fireball",
        "3",
        "20-ft radius up to 150 ft away, 8d6 fire, Dex save for half",
        "750"
       ],
       [
        "Lullaby",
        "Hypnotic Pattern",
        "3",
        "30-ft cube; anyone who fails a Wis save is dazed and does nothing for up to a minute",
        "750"
       ],
       [
        "Molasses",
        "Slow",
        "3",
        "Up to 6 enemies make a Wis save or move and act at half speed for a minute",
        "750"
       ],
       [
        "Encore",
        "Mass Healing Word",
        "3",
        "Up to 6 allies heal 2d4+3 each (bonus action)",
        "750"
       ],
       [
        "Hailstorm",
        "Ice Storm",
        "4",
        "20-ft radius, 2d10 bludgeoning + 4d6 cold, Dex save for half",
        "1,250"
       ],
       [
        "Undertow",
        "Evard's Black Tentacles",
        "4",
        "20-ft square of grabbing tentacles: 3d6 and restrained on a failed Str save",
        "1,250"
       ],
       [
        "Doorway",
        "Dimension Door",
        "4",
        "Teleport up to 500 ft, bringing one friend",
        "1,250"
       ],
       [
        "Gone",
        "Greater Invisibility",
        "4",
        "Invisible for a minute, even while attacking",
        "1,250"
       ]
      ]
     }
    ]
   },
   {
    "id": "10-the-other-open-quests",
    "title": "10 · The other open quests",
    "blocks": [
     {
      "h": "Reading the hymn-book's verses (the star map)"
     },
     {
      "p": "With Ilsabet's log they have two pieces. People who can read stars: **Attar Soloket**, the blind fortune-teller at the Wall of Names (300₮): {{\"Not prayers. A path. It ends where something sings. There's a man standing on it, in a captain's coat.\"}} Or Ironjaw's charts (free, after the yacht), or Gaunt-Ghhul (he wants what's sewn into the hymn-book's spine). Investigation DC 15, or DC 12 with help: they get the first leg of a route out past the Maw, into a region the chart marks \"Forbidden\"."
     },
     {
      "h": "Mother Sabine's missing flock (the main plot)"
     },
     {
      "p": "Ennie, a barefoot 14-year-old who hums, tugs a sleeve: {{\"Are you the ship from the Breach? Mother Sabine prays for people like you.\"}} Twelve of Sabine's congregation went into the Hush and came back strange. She'll pay 3,000₮, everything the shrine has. The full quest is in the app (Quest log → the quest → \"Running it\"), with maps \"Shrine of the Last Light\", \"The Hush\" and \"The singing room\"."
     },
     {
      "h": "What to do with Dask"
     },
     {
      "p": "Buyers: Auditor Venn at the bank, 500₮ (Persuasion DC 15 gets 700) · the Pit's Orks, 300₮ · Snazz Paulz, 600₮ to use him as a Pit opponent · Talia's \"friend\" (secretly Strand), 800₮. **New:** if they bring Dask to the yacht he's useful in the engine room (advantage on pulling the drive), and he stops humming the moment they board. He's scared of the ship."
     },
     {
      "h": "The bank debt"
     },
     {
      "p": "Venn's clerk Voxes them (loaded). At the bank: Pay-in-Four, Cage+, and a payment plan of 2,000₮ a month starting in 30 days. Persuasion DC 15 gets it down to 1,500 a month and knocks 1 off the debt clock. Rescuing Junia Quill also knocks 1 off."
     }
    ]
   },
   {
    "id": "11-random-events",
    "title": "11 · Random events",
    "blocks": [
     {
      "h": "Street events (roll a d12 when they wander or stall)"
     },
     {
      "ol": [
       "**Doorbuster.** The Hacksaw Saint opens its holiday sale. Forty armed people rush one half-price chainsword. Anyone in the way: Dex save DC 12 or 1d6 damage and knocked prone. Grabbing the chainsword: Athletics DC 15.",
       "**Grotcast.** Gubbins the Gretchin podcaster ambushes them with a megaphone: {{\"Where were you when Da Stallion drank his last drink?\"}} (Mikko's suspicion, section 2.)",
       "**Deck-quake.** Gravity drops to half for a minute. A stall of live squigs floats away.",
       "**Tariff riot.** Strand's shop raises prices 30% \"because of Ork tariffs\". An Ork customer takes it personally. (Fight 1 below.)",
       "**The job interview.** \"Senior Void-Engineer, fully remote, equity in the ship!\" Step one is handing over your ship's access codes. Insight DC 12 spots the scam. (Fight 8 below.)",
       "**Founding memberships!** A sweaty man in a gold suit sells \"Founding Memberships of the free vessel, 50₮ each, going to the Throne!\" (Teaser for the yacht. They're worthless paper.)",
       "**The lottery ticket.** A crying man digs through Granny Ferris's scrap for a 12,000₮ winning ticket he threw away. He'll pay 10% to whoever finds it (Investigation DC 15, an hour). The bank pays it out \"in convenient instalments over four hundred years\".",
       "**Lights out.** The deck goes dark. A hundred people hum three notes. The lights come back. Nobody mentions it.",
       "**Bricked arm.** A dock worker's robotic arm locks up mid-handshake with a PC: his subscription ran out. 10₮ unlocks it. His wallet is in the other hand.",
       "**Morris!** Roll for him (🎩) right now.",
       "**Pickpocket** (Sleight of Hand +5) goes for the hymn-book. Perception DC 14 catches a grubby kid with a three-note charm around her neck.",
       "**The woman in grey** asks Antonio which branch of the Inquisition he's with, then leaves before he can answer. (A real Inquisition agent is on Footfall. Just a seed for later.)"
      ]
     },
     {
      "h": "When it turns into a fight (d8)"
     },
     {
      "table": [
       [
        "d8",
        "How it starts",
        "Enemies (Bestiary)",
        "Map"
       ],
       [
        "1",
        "An Ork brawl (it's how Orks say hello)",
        "4 Ork Boy + 4 Gretchin",
        "The Pit, or Footfall: the Spine and districts"
       ],
       [
        "2",
        "Escaped squigs in the market",
        "3 Attack Squig",
        "Footfall: the Spine and districts"
       ],
       [
        "3",
        "A press-gang won't take no",
        "2 Claw Warden + Warden Sergeant",
        "The Claw docks"
       ],
       [
        "4",
        "\"Inquisitor, eh? Prove it.\"",
        "Jory Kell (and the Kell brothers) + 2 Spine Knuckle",
        "The Gilded Grox"
       ],
       [
        "5",
        "A cult snatch team goes for the hymn-book",
        "Choir Whisperer + 2 Choir Cultist",
        "Footfall: the Spine and districts"
       ],
       [
        "6",
        "Mob rent collectors lean on the shop they're in",
        "2 Vell Family Soldier + Vell Capo",
        "Brass Uncle's Arms"
       ],
       [
        "7",
        "Blackout: mutants come up through a floor grate",
        "4 Hush Mutant",
        "The Hush"
       ],
       [
        "8",
        "The scam \"recruiter\" tries it the hard way",
        "Bounty Hunter + 3 Underhive Ganger",
        "Flophouse Row"
       ]
      ]
     },
     {
      "p": "Heat: a public brawl with no deaths +0 · a public killing +2 · killing a guard or shopkeeper +3. A whistle brings 1d4 Claw Wardens in 1d4 rounds."
     },
     {
      "h": "Overheard on Footfall (d10, one per drink, bribe or favour)"
     },
     {
      "ol": [
       "\"Old Castor Vey sold seats on that yacht. A free ship. No tax. Fifty thousand a head.\"",
       "\"His tonic made you see like a Navigator. Bottles still turn up in the Hush. Don't drink 'em.\"",
       "\"Nix sold tickets for a haunted-wreck tour. Four went in. Nix came back alone.\"",
       "\"Strand's paying double to whoever gets that drive.\"",
       "\"Rokky's coach is going around asking about a water bottle.\"",
       "\"Grubnatz never pays in cash. Ask anyone.\"",
       "\"Somebody's buying Ashgrave star charts in old money.\"",
       "\"There's a family of Navigators who'd pay good money to know who killed one of theirs.\"",
       "\"There's an Inquisitor on the station. Keeps his badge in a little leather wallet. Very modern.\"",
       "\"A man in a blue tux with a cabinet did a card trick at the Grox. The card was on fire. He said, 'Well, that's different.'\""
      ]
     }
    ]
   },
   {
    "id": "12-vox-endings-and-table-tools",
    "title": "12 · Vox, endings and table tools",
    "blocks": [
     {
      "h": "Vox ready on the GM screen (Vox tab, all start with \"S5\")"
     },
     {
      "ul": [
       "**Out of the Pit:** Gitgrabba's fight 2 promo · Grubnatz \"come collect\" · Grotflix true-crime trailer · Mikko (anonymous) · Snazz calls out Flappy Jacks",
       "**Town:** Venn's invitation · Founding Membership spam · Ironjaw: \"Really?\" (if the Inquisitor rumour spreads)",
       "**Strand's race:** Oskar: tug at first shift · Oskar: shuttle fuelled · Oskar: it just left",
       "**The yacht:** the Founder's welcome (recording) · Nix · Castor live 1–4 (airlock, after the Promenade, engine room, the invitation) · Strand's permit · Antonio only: the sanctum · Ironjaw: thank you · Antonio only: she sang beautifully",
       "**Endings:** \"Thank you for bringing her home\" · Grotcast episode 2"
      ]
     },
     {
      "h": "Ending the night (pick one)"
     },
     {
      "ul": [
       "**After the yacht:** as the tug pulls away, every light on the dead yacht comes on at once, the big-band record starts again, and on every channel, a voice that isn't Castor's: {{\"Thank you for bringing her home.\"}} Cut.",
       "**If they never got there:** end on the tug ride out at first shift. The violet light in the dome turns toward them. {{\"Welcome, Founder.\"}} Cut.",
       "**Grotcast:** back at their ship, every screen in the docks plays *Who Killed Da Stallion?* Episode 2 ends on a blurry photo of a gauntleted hand over a water bottle. \"Next week: DA HAND.\" Cut."
      ]
     },
     {
      "h": "Heat (0/6)"
     },
     {
      "p": "2: prices up 10% · 3: a guard squad is following them · 4: a bounty and a bounty hunter · 5: their ship is clamped · 6: the whole station turns on them."
     },
     {
      "h": "Names on the fly (d10)"
     },
     {
      "p": "1 Mags Ottenbrau · 2 Brother Fenn · 3 \"Two-Shots\" Darr · 4 Pell Hask · 5 Old Sorrow · 6 Teska Vane · 7 \"Rat-King\" Ollo · 8 Dorrit Vey (a Founder's widow) · 9 Snikrot the ticket grot · 10 Lady Amalthea Crane (Founding Member #3)"
     },
     {
      "h": "After the session"
     },
     {
      "p": "Nothing to type: the Wednesday transcript job logs it. Say out loud at the table what they bought, whether Grubnatz paid in cash, what happened to Pim, and whether Ironjaw got her son's message."
     }
    ]
   }
  ]
 },
 {
  "id": "s6",
  "n": 6,
  "title": "Session 6 — Cleaning Fees and the Free Vessel",
  "date": "2026-12-29",
  "pdf": "session-6-cleaning-fees-and-the-free-vessel.pdf",
  "sub": "GM run sheet · Tue 2026-12-29, 7–10 PM · Party: Antonio Sopranius (Bard 6, Izzi) and Garrus Rook (Eldritch Knight 6, Gabe) on Footfall · For the *Lament* the cousins Polly (Gloom Stalker ranger 6) and Silvian (Assassin rogue 6) join, plus Talia if they still have Dask, or Gaius if Dask is sold or handed to Talia · Money is Thrones (₮) only",
  "goals": [
   "Get into room 14C and read what's left of Crake's wall before the cleaners paint it over",
   "Fly the tug out (Silvian) and get aboard the Lament by one of the two doors",
   "Pull the drive; decide Pim's fate (rescue or harvest)",
   "Find Ironjaw's son's message and Ilsabet's log",
   "Deal with Castor Vey, the Founder"
  ],
  "clocks": [
   {
    "id": "s6-strand",
    "name": "Strand's race for the drive (2: shuttle leaves · 3: his men board · 4: they go for the drive)",
    "size": 4,
    "filled": 1
   },
   {
    "id": "s6-alarm",
    "name": "Castor's alarm (2: live on every speaker · 3: no surprise in the sanctum · 4: staff meeting)",
    "size": 4,
    "filled": 0
   },
   {
    "id": "ctbzairm7",
    "name": "Ledger House debt: 40,000₮ due (one per month, 9 months)",
    "size": 9,
    "filled": 0
   }
  ],
  "sections": [
   {
    "id": "notes",
    "title": "Notes",
    "blocks": [
     {
      "p": "**How to use this:** it reads top to bottom in the order the night will probably go. Read-aloud text is in the tan boxes. Grey boxes are GM-only notes. Every enemy named in bold is in the app's Bestiary and already placed on its map. There are no statblocks in here on purpose."
     },
     {
      "ol": [
       "Before you start",
       "Opening: out of the Hacksaw Saint, down to Flophouse Row",
       "The Coffin Stack and room 14C",
       "To the Claw: the tug, and who flies it",
       "The *Saint Ossian's Lament*: what it is",
       "The *Lament*: room by room",
       "Boss fight: Castor Vey, the Founder",
       "Loot and rewards",
       "The tonic menu",
       "Tonight's fights and how hard they are",
       "The cousins in combat: how it works",
       "Random events",
       "Vox, endings and table tools",
       "If they wander: the side threads (Wazbolt, Gristle's banner, Pit fight 2, Dask, Mother Sabine, Brennick)"
      ]
     }
    ]
   },
   {
    "id": "1-before-you-start",
    "title": "1 · Before you start",
    "blocks": [
     {
      "h": "Where we stopped"
     },
     {
      "ul": [
       "Session 5 ended inside the **Hacksaw Saint** on the Spine, after the shopping. The plan they said out loud: **room 14C on Flophouse Row first, then the *Lament***. Tonight opens with them stepping out of Sister Gristle's shop (the live map has Antonio and Garrus outside the Hacksaw Saint), then the walk down to Flophouse Row.",
       "They have the **key to 14C** (it was sewn into the gold-suit seller's jacket). Lord Aurelian Crake, a founding member of the yacht, came back by lifeboat and died in that bunk two weeks ago, humming and writing on the walls.",
       "Garrus is carrying what they took off the seller (Brennick Saul): **Crake's gold eye pin** (Crake's real Founder's pin), the **Coffin Stack key, room 14C** and a **half-empty vial of violet tonic**. All three are on his sheet now as Codex items, with what they do. Polly's plastic **bronze Founding Member pin** is on Polly's sheet. They also hold a receipt for 50 V-Marks (worthless).",
       "**Strand's people bought Crake's gold keycard** for 2,000₮ yesterday. The receipt was signed \"P. Strand\". That's **Percival Strand**, the Factor's 19-year-old nephew. GM secret: he used the keycard to join Nix's wreck tour this morning and is now trapped aboard (room 5).",
       "Garrus has the **Salvage Writ**: Ironjaw's permission to strip the yacht, plus a tug.",
       "Money on the sheets: Garrus 1,591₮, Antonio 2,074₮."
      ]
     },
     {
      "h": "Who's coming (decided for tonight)"
     },
     {
      "table": [
       [
        "Character",
        "Tonight",
        "Who runs them"
       ],
       [
        "Antonio",
        "Coming",
        "Izzi"
       ],
       [
        "Garrus",
        "Coming",
        "Gabe"
       ],
       [
        "**Polly** (Paulianus)",
        "Not on Footfall. **Joins at the Claw for the Lament** (section 4). He's a \"Founding Member\" now and won't shut up about it.",
        "You out of combat. **Gabe in combat.**"
       ],
       [
        "**Silvian**",
        "Not on Footfall. **Joins at the Claw** and flies the tug (section 4).",
        "You out of combat. **Izzi in combat.**"
       ],
       [
        "Talia",
        "**Comes to the *Lament* if they still have Dask.** If they sell Dask, or let Talia take him to her buyer, she's busy with that and stays behind.",
        "You"
       ],
       [
        "Gaius",
        "**Stays on the *Reckoner's Due* guarding Dask while they still have him.** If Dask is sold or handed to Talia, Gaius comes instead.",
        "You (or hand him to a player, section 11)"
       ]
      ]
     },
     {
      "p": "**On Footfall it's just Antonio and Garrus.** In the app Polly and Silvian are **On ship** right now, so every Footfall fight is set for two. At the Claw, press **↩ Bring back** on both (Party list), plus **Talia** (Dask still aboard) **or Gaius** (Dask gone). The Lament fights then set themselves for five (section 10). Polly is already set to be run by Garrus's player and Silvian by Antonio's. To swap a cousin, it's one click (section 11). Every fight scales itself to whoever is ticked in **⚔ Encounter → Who's here**."
     },
     {
      "h": "The order the night will probably go"
     },
     {
      "table": [
       [
        "Time",
        "What",
        "Section"
       ],
       [
        "0:00–0:10",
        "Outside Flophouse Row. One street event.",
        "2"
       ],
       [
        "0:10–0:45",
        "The Coffin Stack: the landlord, room 14C, the \"cleaners\" (fight or bluff), Crake's wall and his lockbox, then the recruiter's ambush on the way out",
        "3"
       ],
       [
        "0:45–1:00",
        "The Claw: Ironjaw, the tug, Silvian flies them out (roll the tug table once)",
        "4"
       ],
       [
        "1:00–1:15",
        "Nix's ship, and which door they use (Crake's pin or Polly's pin)",
        "6"
       ],
       [
        "1:15–1:45",
        "The Promenade fight, or the servants' route through the cargo hold. Tonic bar, radio room.",
        "6"
       ],
       [
        "1:45–2:15",
        "Engine room: the Void-Warden and the girl, then pulling the drive",
        "6"
       ],
       [
        "2:15–2:50",
        "Castor's sanctum (boss)",
        "7"
       ],
       [
        "2:50–3:00",
        "Ending",
        "13"
       ]
      ]
     },
     {
      "p": "If they rush, the servants' route (Polly's pin) skips the Promenade fight and saves about 30 minutes."
     },
     {
      "h": "Mission timers (in the app's Pressure clocks)"
     },
     {
      "p": "Press **Run this tonight** on this plan and the clocks below are set for you. Strand's race starts at 1, because he's had the keycard since yesterday."
     },
     {
      "table": [
       [
        "Clock",
        "Starts",
        "Tick it when…",
        "What happens"
       ],
       [
        "**Strand's race for the drive**",
        "1/4",
        "They leave the Coffin Stack (+1). Each other stop in town (+1). Once aboard, every 45 real minutes (+1).",
        "**1:** Strand's shuttle is fuelled (send Vox \"Oskar: shuttle fuelled\" at the start). **2:** it leaves for the yacht; Nix's price goes up 200₮; Strand Voxes asking after his nephew. **3:** Strand's men clamp on at the Promenade lounge airlock (launch the wave \"Strand's men\"). **4:** they head for the engine room for the drive: talk, pay or fight. If the drive is already on the tug, they try to take the tug."
       ],
       [
        "**Castor's alarm**",
        "0/4",
        "They use Crake's pin at the grand airlock (+1). Smash the tonic machine (+1). Each failed roll pulling the drive (+1). Any fight that goes past round 4 (+1).",
        "**2:** Castor talks to them live on every speaker from here on. **3:** no surprise in the sanctum: his revellers are already on their feet. **4:** \"Staff meeting\": in the engine room launch \"Castor sends the help\"; in the sanctum, The Gala Goes On fires in round 1."
       ],
       [
        "**Ledger House debt: 40,000₮ (9 months)**",
        "0/9",
        "One per month of game time.",
        "Venn set it at the table: 40,000₮ due in nine months. (This replaces the old 8-step debt clock.)"
       ],
       [
        "Footfall Heat",
        "0/6",
        "As before.",
        "2: prices up 10% · 3: a guard squad follows them · 4: a bounty · 5: their ship is clamped · 6: the station turns on them."
       ]
      ]
     },
     {
      "p": "Mikko's suspicion (who poisoned Rokky) is parked at 0/3. Nobody's at the Pit tonight."
     }
    ]
   },
   {
    "id": "2-opening-out-of-the-hacksaw-saint-down-",
    "title": "2 · Opening: out of the Hacksaw Saint, down to Flophouse Row",
    "blocks": [
     {
      "read": "**Read aloud:** The Hacksaw Saint's door clangs shut behind you. Sister Gristle is still singing inside, badly and loudly, over the hiss of her forge. Out on the Spine the crowd shoves past fight posters and food carts. Flophouse Row is three levels down and a ten-minute walk, past the recruitment stall, which is empty now. The sign says BACK IN 5 · AMAZEON VOID FULFILMENT · WE'RE A FAMILY."
     },
     {
      "p": "If they want anything else on the Spine first, it costs a tick of **Strand's race** (section 14). Then:"
     },
     {
      "read": "**Read aloud:** Flophouse Row is where Footfall keeps the people it hasn't finished using. A long canyon of stacked hab-boxes under the sunset glow of the Furnace Core, laundry lines strung between the gantries, a vending servitor selling single cigarettes. Halfway down the row is a five-storey block with a flickering sign: **THE COFFIN STACK · ROOMS FROM 3₮ · NOW WITH WINDOWS***. The asterisk has been explained in smaller letters: **painted*. Parked outside it is a white van with a smiling cartoon mop on the side: **PRISTINE PASSINGS · Bereavement & Estate Cleaning · We Make Problems Disappear**. Its back doors are open. There are paint rollers inside. Somewhere upstairs, somebody is humming."
     },
     {
      "ul": [
       "Roll **one Flophouse Row street event** now (section 12) while they walk up.",
       "Anyone who listens to the humming (Perception DC 10): it's three notes. Antonio recognises them at once. That's the Choir."
      ]
     }
    ]
   },
   {
    "id": "3-the-coffin-stack-and-room-14c",
    "title": "3 · The Coffin Stack and room 14C",
    "blocks": [
     {
      "p": "**Map:** 🗺 Maps → search **\"Coffin Stack\"** → **\"Flophouse Row: the Coffin Stack (room 14C)\"**, with planned enemies placed. Coffin bunks are stacked in tiers: the ground aisle, **Tier B** 10 ft up and **Tier C** 20 ft up, each behind a railing, with a ladder at the west end and stairs at the east end. Room 14C is on Tier C."
     },
     {
      "h": "The landlord: Nessa Brill, Superhost"
     },
     {
      "p": "The lobby is a caged booth with a hand-lettered sign: **SUPERHOST · 4.97 STARS**. Nessa Brill is in her fifties, cardigan, reading glasses on a chain, a stack of laminated checklists. She thinks the party are the new guests for 14C, because they have the key."
     },
     {
      "ul": [
       "{{\"Oh! You must be 14C. Love that for you. Check-in's quick. There's the nightly rate, three Thrones, plus a forty Throne cleaning fee, a fifteen Throne view fee, and a twelve Throne service fee for processing the fees.\"}}",
       "She hands over the **checkout chores**: {{\"Strip the bunk. Run the dishwasher. Take out the trash. If anyone dies, take them out with the trash. Leave us five stars!\"}}",
       "The \"view\" is a painting of a window.",
       "**She sold Crake's things** at a hush auction to cover his \"outstanding cleaning fee\", and she's re-listing 14C as the **\"Historic Founder's Suite\"** at 30₮ a night. She hired **Pristine Passings** this morning to paint over \"the writing\". {{\"They came recommended. Very reasonable. They hum while they work, which is nice.\"}}",
       "Paying the 70₮ makes her chatty (she'll tell them everything above). Antonio's badge works on her too: Deception with advantage. She panics: {{\"Is this about the reviews? I can explain the reviews.\"}}"
      ]
     },
     {
      "h": "Room 14C (the cleaners are already in)"
     },
     {
      "read": "**Read aloud:** Up two ladders, at the end of the top gantry, the door of 14C is propped open with a paint tin. The coffin bunk inside is about the size of a wardrobe lying down. Every inch of it, the walls, the ceiling, the inside of the lid, is covered in tiny handwriting, scratched in with something sharp. It spills out of the door onto the gantry wall in long crooked lines. Five people in white hazmat hoods are painting over it with rollers. They're humming in harmony. The one standing inside the bunk, the foreman, turns around with a roller in his hand and a name badge that reads **MR. SPOTLESS**. {{\"Afternoon. Estate cleaning. Won't be a minute. Please don't read the walls. It's a privacy thing.\"}}"
     },
     {
      "ul": [
       "They are **Hollow Choir** cultists pretending to be a cleaning firm. The Choir is quietly scrubbing every trace of the yacht's \"song\" off Footfall before anyone reads it.",
       "On the map (set for Antonio and Garrus): **Mr. Spotless** (a Choir Whisperer) in 14C, a second **Choir Whisperer** on Tier B, a **Choir Fanatic** on the ground aisle running a floor buffer, and **4 Choir Cultist** on the gantries with paint and rollers. Two more cultists are by the van (the wave **\"Backup from the van\"**). Only the street is revealed: reveal each tier as they go in.",
       "**The wall timer:** while the party talks, stalls or fights, **the cleaners keep painting**. At the start of every round of combat, or every minute of talking, roll on **\"What's left on Crake's wall\"** below: that clue is painted over and lost. A clue that's already gone means nothing new is lost."
      ]
     },
     {
      "table": [
       [
        "They…",
        "Roll",
        "What happens"
       ],
       [
        "Tell them to stop and leave",
        "Intimidation DC 13",
        "They put down the rollers and file out humming. Mr. Spotless takes his clipboard (it has a list of addresses on it; see below)."
       ],
       [
        "Antonio flashes the fake Inquisitor badge",
        "Deception DC 13, with advantage",
        "Total panic. The cultists bolt for the van. Mr. Spotless shouts {{\"FINISH THE WALL!\"}} and keeps painting: one more clue is lost, then he runs too. Catching him: a grapple or a bola."
       ],
       [
        "Ask questions politely",
        "Insight DC 12",
        "They're terrible liars. {{\"We're a family business. Very old family. Very big family.\"}}"
       ],
       [
        "Attack, or grab a roller",
        "Fight",
        "The short fight below."
       ]
      ]
     },
     {
      "gm": "**The fight (medium, about 20 minutes, or none if they scare or talk past them).** It's the first of two back to back: the recruiter's crew jumps them on the way out (below), so don't let this one drag. The Fanatic hits hardest: two knives, a once-per-fight Warp Whisper (stun) and Hymn of Pain (3d10). Both Whisperers can use **Three Notes** (a 20-foot charm: anyone who fails lowers their weapon and hums). The cultists drop fast. When both Whisperers are down, any cultist left alive runs. A fall from Tier C is 20 ft (2d6). Shoving someone over a railing is a normal shove."
     },
     {
      "h": "What's left on Crake's wall (d6)"
     },
     {
      "ol": [
       "**The deck plan.** A careful sketch of the yacht with two doors circled: {{\"PINS ARE FOR GUESTS. KEYS ARE FOR STAFF.\"}} The grand airlock (for real Founder's pins) leads into the Promenade. The servants' door leads into the cargo hold, right next to the engine room. The engine room is marked {{\"THE DRIVE IS HERE. SO IS SHE.\"}} If they have this, they know both routes (section 6).",
       "**The warning.** {{\"DON'T TOUCH THE LITTLE ONES. THE BRASS MEN REMEMBER.\"}}",
       "**The vault code.** {{\"VAULT 1-1-2. HE ALWAYS SAYS IT'S EMPTY.\"}} Castor's private vault behind his desk on the sanctum balcony opens with it. Inside: 4,000₮ in real Thrones and 2 revellers having a very quiet party.",
       "**The receipts.** A neat ledger, top to bottom: {{\"THINGS I PAID FOR: membership, 50,000. Clarity, 212 bottles. Lifeboat seat, 9,000. This bunk, 3 a night. THINGS I OWN: this bunk (rented).\"}} Nothing useful. Read it out anyway.",
       "**The song.** The three-note symbol, hundreds of times, and under it: {{\"SHE STOPPED SINGING. THEN THE SHIP STARTED.\"}} Antonio: Wisdom save DC 12 or he hears the three notes for the next hour (no Insanity, just creepy).",
       "**The verse.** {{\"UNDER AN EYE THAT NEVER BLINKS.\"}} It matches a line they'll find in Ilsabet's log tonight. When Garrus touches it, he feels the same faint pull from the Warp he felt from the hymn-book."
      ]
     },
     {
      "h": "Crake's lockbox"
     },
     {
      "p": "Under the mattress, a loose panel (Investigation DC 13, or automatic if they strip the bunk, which is technically one of the checkout chores):"
     },
     {
      "ul": [
       "**One Clarity tonic, \"Doorway\"** (Dimension Door, section 9). Give it from the GM screen: Give items → \"Doorway\".",
       "**A gold-edged invitation:** {{\"The Founder requests the pleasure of your company. Black tie. Admit one Founder.\"}} On the yacht, showing it to a Gilded Reveller makes that reveller bow and escort them instead of attacking, until someone hurts it. One use. Give it from the GM screen: Give items → \"Crake's gala invitation\".",
       "120₮, and a photograph of a young man and a Navigator girl at a gala, both laughing. On the back: {{\"Ilsabet's 16th. Best party of my life.\"}}"
      ]
     },
     {
      "h": "Mr. Spotless's clipboard"
     },
     {
      "p": "If they catch him, search him, or he drops it: a work order list, all crossed off except three addresses: **\"14C, Flophouse Row\"**, **\"the Shrine of the Last Light (kitchen wall)\"** and **\"Saints & Sundries (back room)\"**. That's Mother Sabine's shrine. A hook for the main plot, nothing more tonight. If he's questioned, all he'll say is {{\"The guests aren't to be found early. The room is kept.\"}} Antonio reading his mind hears the singing, and under it a warm voice: {{\"We kept your room.\"}}"
     },
     {
      "p": "Nessa, when it's over: {{\"That's coming out of the deposit.\"}}"
     },
     {
      "h": "On the way out: the recruiter's ambush"
     },
     {
      "p": "The job-interview \"recruiter\" from the Spine works for **Amazeon Void Fulfilment** (\"Earth's most customer-obsessed subsector\", founded by Lord Jeph Bezzos of Terra, who lives in a rocket-shaped spire). Antonio's fake access codes (8008S 42069 69) bounced, and he's been tailing them since. When they step back onto Flophouse Row, launch the wave **\"On the way out: the recruiter's crew\"** from ⚔ Encounter on the Coffin Stack map: a **Bounty Hunter** and **4 Underhive Ganger** close in from both ends of the street."
     },
     {
      "p": "{{\"Servus Ben Doveris! Rock star! Your access codes bounced. Let's circle back. Amazeon is a family, and family shares its ship codes.\"}}"
     },
     {
      "ul": [
       "They want the real codes, not a massacre: two down and the rest run. The cleaners' van is good cover.",
       "Talking: Persuasion DC 15 (\"the codes changed, we'll send the new ones\") buys a day; Intimidation DC 14 once one of them is down and they all run. The Bounty Hunter can be bought off for 300₮.",
       "On him: an Amazeon lanyard, a data-slate of \"candidates\" (the only other name is \"Servitus E Dominus\" twice) and a 5-star review card for himself."
      ]
     }
    ]
   },
   {
    "id": "4-to-the-claw-the-tug-and-who-flies-it",
    "title": "4 · To the Claw: the tug, and who flies it",
    "blocks": [
     {
      "p": "Tick **Strand's race** as they leave the Coffin Stack. Send the Vox **\"S6 Ironjaw: no pilot\"**."
     },
     {
      "h": "The cousins join them"
     },
     {
      "p": "Polly and Silvian are waiting at Ironjaw's berth with bags packed (they heard there's a ship to scrap). So is **Talia** if they still have Dask (Gaius stays on the ship with him), or **Gaius** if Dask has been sold or handed to Talia. **In the app, press ↩ Bring back on each one who's coming** (Party list), then place them on the map when the Lament starts."
     },
     {
      "ul": [
       "Polly is wearing his brand-new **Founding Member pin**. It came in the post this morning. It's plastic, a bit bent, and says **FOUNDING MEMBER #48,113 · BRONZE TIER**. He polishes it on his sleeve every time someone looks at him.",
       "Silvian has already \"borrowed\" Ironjaw's spare flight jacket. Nobody asks."
      ]
     },
     {
      "h": "Ironjaw's tug, and why Silvian flies it"
     },
     {
      "p": "Ironjaw is in her crane cabin, watching the dark yacht through a scope. The tug is fuelled at the end of the berth: a stubby brass thing with one big clamp arm, called **Old Biddy**."
     },
     {
      "ul": [
       "She **won't send a pilot**: {{\"Every pilot I've sent near that thing comes back humming. Tug's yours. Bring her back with the drive on the clamp or don't bring her back.\"}}",
       "**Silvian flies.** He's a void smuggler; this is his trade. He takes the stick like he's been waiting all week: {{\"Family rate. I'm charging you for fuel.\"}} No roll needed to get there. A roll from the tug table (section 12) might ask him for one (his Dex check is good).",
       "**At the yacht, Silvian clamps the tug to whichever door they pick** (section 6) and comes aboard with everyone. The tug waits, locked. Nobody minds it unless Strand's race hits 4 (then Strand's men try to take it).",
       "**If Silvian isn't with them:** Ironjaw flies them herself, grumbling, drops them at the door and backs off a hundred metres: {{\"Vox me when you've got it. I'm not parking next to that thing.\"}}",
       "Flying their own broken corvette over instead: Piloting DC 12 (Silvian), or the drive coughs (+300₮ to the repair bill)."
      ]
     },
     {
      "p": "Roll **once on \"On the tug out\"** (section 12) on the way."
     }
    ]
   },
   {
    "id": "5-the-saint-ossian-s-lament-what-it-is",
    "title": "5 · The Saint Ossian's Lament: what it is",
    "blocks": [
     {
      "h": "The short version"
     },
     {
      "p": "It's BioShock's Rapture on a space yacht. **Patriarch Castor Vey** is our Andrew Ryan: a 200-year-old billionaire who got sick of taxes, priests and the Emperor, so he turned his family's luxury yacht into a floating private nation for the ultra-rich. No taxes, no church, no government, only \"merit\", and he decided what merit was. The richest people in the region paid **50,000₮ each** to move aboard."
     },
     {
      "p": "Then he sold them **Clarity**: a glowing violet tonic that gives you powers (it's our plasmids). It's made from the blood of his own granddaughter, **Ilsabet**, the ship's Navigator. (A Navigator is a rare mutant ship-pilot with a third eye in the forehead that can see through the Warp. Their blood is priceless.) The guests drank and drank. It drove them mad. The party never stopped."
     },
     {
      "p": "**And Castor is still aboard, alive,** watching through floating camera-skulls and talking to the party over the ship's speakers the whole way in, like Ryan does."
     },
     {
      "h": "The truth (GM only)"
     },
     {
      "ul": [
       "**Ilsabet is dead, and Castor killed her.** A messenger from the Lord-Captain (Oriel, the campaign's villain behind the singing cult) offered Castor \"a market that never ends\" if the yacht flew toward the singing in deep space. Ilsabet, the only one who could steer, refused. Castor cut her throat himself. Without a pilot the yacht drifted out of the Maw and ended up at Footfall.",
       "Her log book is in her lap. It proves the Ashgrave family's own pilot was murdered last year too, and it holds the **next clue to the star map** the party is piecing together.",
       "The guests who drank the most are **Third-Eye Prodigies** (a third eye forced its way open). The rest are **Gilded Revellers**, still in their party masks, still at the party.",
       "**Little Sisters → Vial-Cherubs.** When one granddaughter couldn't bleed enough, Castor bought orphan children out of the bank's debtor cages and wired them up to drain leftover tonic out of the guests, dead or alive.",
       "**Big Daddies → Void-Wardens.** Each child is guarded by a **Void-Warden**: one of the yacht's old hull-repair divers, sealed into his brass diving suit forever. It only cares about its child.",
       "**Crowmother Nix**, a scavenger captain, was paid by Strand to strip the yacht first. Two of her crew died in the tonic bar. Two are hiding in the cargo hold. She's on her own ship outside, too scared to go in.",
       "**Ironjaw's son:** the ship's radio log holds a 20-year-old distress call from a scout ship, the *Hesper's Due*, signed by **Lt. Cael Mabrenn**. That's her son."
      ]
     },
     {
      "h": "What it looks and sounds like"
     },
     {
      "ul": [
       "**Looks:** Art deco in gold and black marble. Frost on everything. Every saint statue has been chiselled off and replaced with a statue of Castor, chin up, pointing at the future. Champagne glasses frozen to the tables.",
       "**Banners everywhere:NO TITHE · NO PRIEST · NO THRONE.** · **A FOUNDER CHOOSES. A SERVITOR OBEYS.** · **WHAT YOU EARN, YOU KEEP.**",
       "**Sounds:** a big-band record looping somewhere. Polite laughter from empty rooms. A deep groan through the hull like a whale: that's a Void-Warden walking. A little girl humming.",
       "**Money:** loose **Thrones** everywhere. The rich dropped them like litter. Each room has **1d6 × 10₮** on the floor if anyone bothers to pick it up. Let them.",
       "**Brochures** on every table: {{\"FOUNDING MEMBERSHIP: 50,000₮. Leave the Imperium behind. Oxygen not included.\"}}",
       "**Castor's recordings**: brass plaques with his face on them play his old speeches when touched (below). Separately, the live Castor cuts in over the speakers; those are loaded as Vox."
      ]
     },
     {
      "h": "Castor's voice (play him as Andrew Ryan)"
     },
     {
      "p": "Smooth, proud, completely sure he's the hero. He never shouts until phase 2 of the boss fight. Lines to steal:"
     },
     {
      "ul": [
       "{{\"Is a Navigator not entitled to the sight of his own eye? No, says the Ecclesiarchy, it belongs to God. No, says the Throne, it belongs to the Imperium.\"}}",
       "{{\"I chose something different. I chose the free vessel.\"}}",
       "{{\"A Founder chooses. A servitor obeys.\"}} (He says this every time someone does what he asks.)",
       "His tic: he asks for everything with {{\"if you'd be so good.\"}} If anyone points out that they did what he asked, he smiles."
      ]
     },
     {
      "h": "The five recordings (brass plaques, one per area)"
     },
     {
      "ol": [
       "**Airlock:** {{\"Welcome, Founder. You've left behind the tax man, the priest and the Throne itself. Aboard the free vessel, what you see, you own. And you, my friend, are going to see so much.\"}}",
       "**Promenade:** {{\"They asked me, 'Castor, who'll scrub the toilets on a ship full of geniuses?' I said the market will provide. It did. Servitors. Very affordable ones.\"}}",
       "**Tonic bar:** {{\"One sip of Clarity and you see as a Navigator sees. A little nosebleed is the price of vision. Side effects may include humming.\"}}",
       "**Engine room:** {{\"Some call our little helpers 'children'. I call them the youngest entrepreneurs in the galaxy. Every one of them is paying off a debt. That's freedom.\"}}",
       "**Outside the sanctum:** {{\"Ilsabet refuses to steer for the voice. Ungrateful. Everything she has, I gave her. Everything I have... well. She gave me that.\"}}"
      ]
     }
    ]
   },
   {
    "id": "6-the-lament-room-by-room",
    "title": "6 · The Lament: room by room",
    "blocks": [
     {
      "p": "**Maps** (🗺 Maps, search \"Lament\"; leave \"Place the map's planned enemies\" ticked):"
     },
     {
      "ul": [
       "**\"The Saint Ossian's Lament (derelict yacht)\"**: the whole ship. Use it for Nix's ship, the airlock, the radio room and the cargo hold.",
       "**\"Lament: the Founder's Promenade and tonic bar\"**: the gala fight, and Strand's men if they come.",
       "**\"Lament: the engine room (the drive)\"**: the Void-Warden, the girl and the drive. New tonight.",
       "**\"Lament: the Founder's sanctum (boss)\"**: Castor."
      ]
     },
     {
      "read": "**Read aloud:** The *Saint Ossian's Lament* hangs at the edge of the station's lights like a ballroom someone threw into space. A long hull of gold and black glass, sunburst fins, and on the prow, where a saint used to be, a smug old man carved in brass, pointing at the stars. Every window is dark except the dome on top, where a violet light pulses slowly, like breathing. As Silvian brings the tug in, every speaker on your suits crackles, and a warm, very pleased old voice says: *\"Welcome, Founder.\"* Clamped to the yacht's side is a scavenger ship with its lights off, and clamped to that, swinging gently, a little brass ball with portholes and a hand-painted sign: WRECK TOURS · NIX'S HAUNTED EXPERIENCE · NO REFUNDS."
     },
     {
      "h": "Room 1 · Nix's ship (talk, pay or fight)"
     },
     {
      "p": "**Crowmother Nix** calls them on the Vox: {{\"Morning, sweethearts. Salvage law is whoever's still breathing. Problem is, the old man in there is still breathing. Not sure he should be.\"}}"
     },
     {
      "p": "She wants to get paid and get away from this ship. She'll tell them for free that her crew went quiet after the singing started, and that \"the rich man\" is paying her."
     },
     {
      "table": [
       [
        "They…",
        "Roll",
        "What happens"
       ],
       [
        "Pay her off",
        "None",
        "400₮ (600₮ if Strand's race is at 2 or more). She takes it and leaves, and hands over the deck plans: advantage on the first search roll aboard, and they learn both doors (same as clue 1 from Crake's wall)."
       ],
       [
        "Talk her into it",
        "Persuasion DC 15",
        "Same as paying, for free. On a fail she wants 600₮."
       ],
       [
        "Antonio flashes the fake Inquisitor badge",
        "Deception DC 13, with advantage",
        "**Success:** she panics, gives them the deck plans for free, AND hands over **Strand's work order** (Strand paid her 2,000₮ to strip the drive). Show it to Ironjaw: she fines Strand and gives them a 500₮ finder's fee. Show it to Strand: he pays 1,000₮ to get it back and Strand's race freezes. **Fail:** {{\"Nice wallet, grandpa.\"}} Her price goes up 200₮."
       ],
       [
        "Insult her or attack",
        "Fight",
        "**Crowmother Nix** and **4 Rustcrow Scavenger** fight from her ship. Nix gives up at half HP and offers the deck plans to stop."
       ]
      ]
     },
     {
      "p": "Whatever they choose, she warns them: {{\"The big brass ones won't touch you if you don't touch the little girls. Whatever you do.\"}}"
     },
     {
      "p": "**The tour pod:** {{\"It's a premium experience. They signed a waiver. It mentions death thirty-seven times. I counted.\"}} Four rich tourists paid 2,000₮ each to go in nine hours ago. Three are alive and barricaded in the radio room (room 5): **Percival Strand** (the Factor's nephew, who brought Crake's gold keycard and got them in through the Founder's door), **Junia Quill** (a banker's niece) and **Tobble Wrent**, who narrates everything into a recorder for his followers. The fourth tourist is dead in the tonic bar, smiling."
     },
     {
      "h": "Room 2 · Which door? (the pins)"
     },
     {
      "p": "The yacht has two docking doors, and each has a brass pin-reader shaped like an eye. Silvian can clamp the tug to either one."
     },
     {
      "table": [
       [
        "Door",
        "Opens for",
        "Where it leads"
       ],
       [
        "**The grand airlock**",
        "Crake's gold eye pin (Garrus has it)",
        "The reader chimes: {{\"Welcome home, Founder Crake.\"}} Then Castor's voice, live, puzzled: {{\"Aurelian? ...No. You're not Aurelian.\"}} (Castor's alarm +1.) They come in through the **Promenade**: the gala fight, the tonic bar, the radio room, then the engine room."
       ],
       [
        "**The servants' door**",
        "Polly's plastic pin",
        "The reader thinks for a long time. {{\"Welcome, Founding Member number forty-eight thousand, one hundred and thirteen. Bronze tier. Please use the servants' entrance. Do not make eye contact with Founders.\"}} Polly is delighted. They come in through the **cargo hold**, right next to the **engine room**. They skip the Promenade unless they go looking."
       ],
       [
        "Nix's boarding tube",
        "Nobody (it's cut in)",
        "Into the Promenade, same as the grand airlock but without the alarm tick."
       ]
      ]
     },
     {
      "p": "Frost on the walls. Big-band music ahead. Antonio hears three notes underneath it. Recording 1 plays at whichever door they use. A camera-skull with a gold sunburst floats down to look at them and Castor speaks live for the first time (Vox \"Castor live 1\"). If Polly is seen: Vox **\"S6 Castor: a bronze member\"**."
     },
     {
      "h": "Room 3 · The Founder's Promenade (fight)"
     },
     {
      "p": "A long gold hall, two storeys high, with galleries 20 ft up behind brass railings. Toppled brass statues of Castor, frozen champagne, Thrones on the floor, masked party guests slumped in deck chairs."
     },
     {
      "ul": [
       "**Four of the guests are alive:4 Gilded Reveller**, hidden on the map, pretending to be corpses, and a **Third-Eye Prodigy** behind the tonic bar counter. Perception DC 13 spots one breathing. Launch **\"The gala wakes up\"** halfway down the hall: {{\"Are you new money? You smell like new money.\"}}",
       "Round 2, launch **\"Guests on the galleries\"**: 3 more revellers lean over the railings with gold derringers.",
       "They fight with broken champagne glasses and tiny gold pistols, and teleport short distances when hurt.",
       "**Trick:** anyone who shouts one of the banner slogans at a reveller (Deception DC 12) makes it stop and applaud for a round. Crake's invitation turns one reveller into an escort.",
       "Recording 2 is on the wall. After the fight, Castor live 2 plays."
      ]
     },
     {
      "h": "Room 4 · The mirror salon and tonic bar (shop)"
     },
     {
      "p": "Velvet couches. Two dead scavengers and a dead tourist sit facing a long mirror, smiling. Recording 3 is behind the bar."
     },
     {
      "ul": [
       "**The Clarity vending machine still works**, and it takes Thrones. In the app: Shops → **\"The Clarity Bar (vending shrine)\"**. Nine tonics (section 9). With each sale it says, in Castor's voice: {{\"An excellent investment.\"}}",
       "Smashing it open instead: Athletics DC 15. They get 1d4 random tonics, and it's loud (Castor's alarm +1).",
       "The Prodigy at the counter is Castor's grandson, **Corvin Vey**. He wears a gold Founder's pin."
      ]
     },
     {
      "h": "Room 5 · The radio room"
     },
     {
      "p": "The three tourists are barricaded in here; Tobble is narrating ({{\"Day one, hour nine. The rich kid has started crying again.\"}}). **Percival** has Crake's gold keycard in his pocket. He'll trade it for an escort out, and Strand will owe them. The ship's radio log holds Ironjaw's son's last message: automatic if they search and mention her son, otherwise Investigation DC 12 (text in section 8)."
     },
     {
      "h": "Room 6 · The cargo hold (the servants' door)"
     },
     {
      "p": "**2 Rustcrow Scavenger** are behind a wall of crates, and they shoot at anything that moves. Talk them down: Persuasion DC 12. They surrender easily and just want to go home (Silvian can fly them back to Nix's ship for 50₮ each). There's a case of real yacht wine (200₮). If they came in through the servants' door, the engine room is through the next hatch."
     },
     {
      "h": "Room 7 · The engine room: the Void-Warden and the little girl"
     },
     {
      "p": "**Map:** \"Lament: the engine room (the drive)\". The drive core sits in the middle, ringed by hot plasma vents. Catwalks 10 ft up along both long walls. The coolant shut-off valve is on the east wall."
     },
     {
      "read": "**Read aloud:** Something groans through the deck plates, low and long, like a ship about to break. Then you see it: eight feet of riveted brass diving suit, three glowing amber portholes for a face, a huge drill where its right hand should be. It isn't looking at you. It's watching a little girl in a stained party dress who is kneeling beside a dead man with a long brass needle, humming, drawing violet light out of him into the glass tank on her back. She looks up. {{\"Mister Warden, look. More sleepy guests.\"}}"
     },
     {
      "p": "On the map: **1 Void-Warden** (the Big Daddy) and **1 Vial-Cherub** (the Little Sister), in the coolant bay. Recording 4 is on the wall. Castor live 3 plays when they arrive."
     },
     {
      "ul": [
       "**The Warden ignores them** unless they get in its way, threaten the girl, or attack it. They can sneak past (Stealth DC 12) or simply walk past slowly. The drive core is in the middle of the room; the girl is in the coolant bay. They can work on the drive without touching her.",
       "**The moment the girl is hurt or grabbed**, the Warden goes berserk: it charges, drills, and fights to the death. It's the toughest normal enemy on the ship. Let them see that before they decide.",
       "**Keep it from wiping them:** it only cares about the girl. If everyone backs off more than 30 feet from her, it stops after a round and goes back to her side."
      ]
     },
     {
      "gm": "**The choice (once the Warden is down, or she's alone): rescue or harvest.**"
     },
     {
      "ul": [
       "**Rescue her:** calm her with Persuasion or Medicine DC 13, or Garrus uses Healing Hands on her (automatic) and the violet drains out of her eyes. She falls asleep and wakes up as a normal, terrified eight-year-old called **Pim**. If the Warden is still alive, it kneels beside her and stays there, harmless. Ironjaw takes her in. Rewards: **Heroic Inspiration for everyone in the room**, and next session Pim brings them a present she found aboard: one random Clarity tonic. The bank also sends a letter saying Pim is their property and the party owes 300₮ for her.",
       "**Harvest her:** drain her tank into **two Vials of Pure Clarity** (section 8). Pim doesn't wake up. Everyone in the room saw it happen, Polly and Silvian included: Polly won't look at whoever did it until the next long rest, and Talia hears about it."
      ]
     },
     {
      "h": "Stripping the drive (~1 hour in the game)"
     },
     {
      "p": "They need **3 successes before 2 failures**, using any mix of:"
     },
     {
      "ul": [
       "**Athletics DC 13:** haul the heavy core out.",
       "**Tinker's tools or Intelligence DC 14:** disconnect it safely.",
       "**Investigation DC 12:** find the coolant shut-off (on the east wall, in the coolant bay, next to the girl).",
       "**Silvian or Polly can help once each** (gives advantage). **Polly is the techie:** Tinker's tools +4 with advantage on fixing, hacking or sabotaging machines, so he's the one to roll the DC 14 disconnect. His \"I told you it was listening\" can also open or seal the coolant bay door.",
       "**A breather:** the job takes an hour. Anyone who isn't rolling can take a **short rest** while the others work. Say it out loud. It's the party's chance to heal before the boss."
      ]
     },
     {
      "p": "**Success:** the drive comes out clean and Silvian walks it onto the tug's clamp. **Two failures:** it comes out damaged; repairs are still free, but their ship flies at half speed until a 500₮ fix. **Each failure is loud: Castor's alarm +1.**"
     },
     {
      "p": "While they work, Castor talks: {{\"Careful with that. It's worth more than all four of you. I've seen your accounts.\"}}"
     },
     {
      "h": "Strand's men (Strand's race at 3)"
     },
     {
      "p": "A sleek shuttle clamps onto the Promenade lounge. Launch **\"Strand's men\"** on the Promenade map: **4 House Trooper** in cream and gold. Strand on the Vox: {{\"Gentlemen. I have a permit that says this is mine. Shall we not be tiresome about it?\"}}"
     },
     {
      "ul": [
       "Ironjaw's Salvage Writ beats Strand's permit, on paper. Persuasion or Intimidation DC 14 makes the troopers wait for orders. The fake badge works on the troopers, but not on Strand.",
       "If they have Percival, Strand withdraws through gritted teeth: {{\"Do give my nephew back. I'll... consider us even.\"}}",
       "If they showed him his own work order, he leaves without a fight.",
       "If it comes to a fight, the troopers retreat to their shuttle at half strength. Castor watches on his skulls and claps: {{\"Competition! Marvellous!\"}}"
      ]
     }
    ]
   },
   {
    "id": "7-boss-fight-castor-vey-the-founder",
    "title": "7 · Boss fight: Castor Vey, the Founder",
    "blocks": [
     {
      "p": "**Map:** \"Lament: the Founder's sanctum (boss)\". Castor live 4 plays at the sanctum door ({{\"Come up, gentlemen. I've poured four glasses.\"}}), followed by recording 5."
     },
     {
      "read": "**Read aloud:** The sanctum is round, under a dome of black glass, and it's the only warm room on the ship. Gold everywhere. Racks of glowing violet bottles. Brass pipes run down from the dome into huge glass vats of tonic along the walls. On the pilot's throne sits a young woman with a cloth tied over her forehead and her throat cut. On the balcony above her, a tall, handsome old man in a gold smoking jacket is pouring amasec into four glasses. He looks at Polly's pin and smiles very kindly. {{\"Gentlemen. Sit. You've done very well, and I respect that. So let's talk like adults. Let's talk like businessmen.\"}}"
     },
     {
      "h": "Before the fight: his offer"
     },
     {
      "p": "He offers them Founding Membership, 50,000₮ each (he doesn't have it), the drive as a gift, and a share of \"the market that never ends\", if they fly the yacht toward the singing for him."
     },
     {
      "ul": [
       "Antonio reading his mind, or Insight DC 14: he means every word, and he has already decided to kill them afterward.",
       "He tries to split the cousins off: {{\"Paulianus. A Founding Member. Bronze, yes, but bronze is where gold starts. Why are you carrying their bags?\"}} If they somehow agree to his deal, Polly and Silvian draw on him themselves: {{\"Family don't sell family, old man.\"}}",
       "If they ask about Ilsabet, he admits it proudly: {{\"She was a shareholder who refused to vote. I simply... bought her out.\"}}"
      ]
     },
     {
      "h": "How hard it is tonight (five of them)"
     },
     {
      "p": "The cousins are level 6 now, on par with Antonio and Garrus. The app picks Castor's step from whoever is ticked in **⚔ Encounter → Who's here**:"
     },
     {
      "table": [
       [
        "Who's there",
        "Step",
        "Castor",
        "Helpers"
       ],
       [
        "Antonio, Garrus, Polly, Silvian + **Talia** (they kept Dask) or + **Gaius** (Dask gone)",
        "As written",
        "165 HP, 3 legendary actions, Gaze 6d8 DC 17, Address DC 16",
        "2 Gilded Reveller + Third-Eye Prodigy; Gala Goes On twice (4 more Revellers); the Void-Warden wave is there if they're cruising"
       ],
       [
        "Only the four",
        "Reduced",
        "140 HP, 3 legendary actions, same DCs",
        "Same helpers"
       ]
      ]
     },
     {
      "ul": [
       "This is the boss as designed, so it should be hard. HP to protect: Antonio 48, Garrus 53, Polly 52, **Silvian 39**, Gaius 77 (rages, \"Get behind me\"), Talia (Battle Master 7).",
       "Expect about 25–35 a round from him and his guests. The danger is the Gaze: a 30-foot cone, so if they bunch up it can hit everyone. Have Castor say {{\"Do stand together, it's so much more efficient,\"}} before the first one. That's their hint to spread out.",
       "Cousin tricks that matter here: Polly's **\"The Box\"** sentry gun gives Castor another target; Silvian's **\"Off the books\"** (invisible) gets him up to the balcony; Gaius's **\"Human wrecking ball\"** throws a Reveller (or Silvian) 20 ft.",
       "If someone is about to die, press **Easier +** mid-fight (Reduced 140 HP, then Light 115 HP with 2 legendary actions); damage already taken is kept. Too easy: launch the Void-Warden wave."
      ]
     },
     {
      "h": "Phase 1: the gentleman (until he's at half HP)"
     },
     {
      "ul": [
       "He stays up on the **balcony** (20 ft up, behind a railing) and fights with his cane and a gold laspistol.",
       "**His shield halves all damage from guns**, so somebody has to get up there: take the stairs, climb (Athletics DC 12), or Misty Step. (Polly's shotgun and Silvian's pistols are halved too. Silvian is the climber.)",
       "Every turn he uses a bonus action to talk someone down (disadvantage on their next attack against him): {{\"Think of the margins, son.\"}}",
       "His **legendary actions** (2 per round tonight): hit back with the cane; order the reveller to move and attack (\"Staff meeting\"); or, for both, a short speech that deals psychic damage to everyone near him and stops them using reactions (Founder's Address)."
      ]
     },
     {
      "h": "Phase 2: the third eye (when he drops to half HP)"
     },
     {
      "ul": [
       "Launch the wave **\"The third eye opens\"**: he drinks the last bottle of Ilsabet's blood (heals 2d10, the app does it), rips the cloth off his forehead, and his own third eye opens. His gun shield shorts out.",
       "New attack: **Navigator's Gaze**, a 30-foot cone (Wisdom save). Anyone who fails by 5 or more is stunned for a turn.",
       "He teleports up to 30 feet every turn.",
       "{{\"Do you know what I SEE? I see the price of you. It isn't much.\"}}",
       "Antonio hears the cult's voice under the singing as the eye opens: {{\"Welcome, guests. We kept your room.\"}} (The same words as Mr. Spotless.) Wisdom save DC 12 or 1 Insanity.",
       "The eye looks at Garrus a heartbeat longer than anyone else. {{\"Oh. Interesting.\"}} Don't explain it."
      ]
     },
     {
      "h": "Room tricks (lair actions, once per round on initiative 20)"
     },
     {
      "ul": [
       "**Tonic mist:** the pipes spray violet mist on a 20-foot square. Con save DC 14 or poisoned for a turn, and they hear the singing.",
       "**Lights out:** the room goes dark until the next round. Castor can still see. (Polly's Gloom Stalker darkvision ignores this: give him the spotlight.)",
       "**The party goes on:** a Gilded Reveller rises from the corpses at the edge of the room (once tonight)."
      ]
     },
     {
      "h": "Things the players can use"
     },
     {
      "ul": [
       "**The tonic vats** (the hazard squares along the walls) can be shot. Each bursts in a 10-foot radius: Con save DC 13 or 2d6 poison and poisoned. If Castor is next to one when it bursts, his gun shield shuts off early.",
       "**The vault** behind his desk, if they have the code from Crake's wall (1-1-2).",
       "**The throne** holds Ilsabet's body and her log book."
      ]
     },
     {
      "h": "Ending it"
     },
     {
      "ul": [
       "At 20 HP he begs and offers everything: the vault code, his gold pin, his cane. He swears the vault is unguarded. It isn't: 2 Gilded Reveller are inside. (If they read the code on Crake's wall, they already know he's lying.)",
       "Killing him in the middle of his last speech is very satisfying. Let them.",
       "If they take him alive to Ironjaw, she hangs him from a dock crane by morning, and the bank sells tickets."
      ]
     }
    ]
   },
   {
    "id": "8-loot-and-rewards",
    "title": "8 · Loot and rewards",
    "blocks": [
     {
      "h": "Weapons and items (all in the app)"
     },
     {
      "p": "Give them from the GM screen (**Give items**, search the name). Each one has full rules on its Codex card."
     },
     {
      "table": [
       [
        "Item (search this name)",
        "From",
        "What it does (short)",
        "Sells for"
       ],
       [
        "**The Founder's Cane** (very rare power weapon)",
        "Castor",
        "+2 to hit and damage, 1d8 bludgeoning, ignores armour resistance, stops reactions. Once per short rest, when someone next to you misses you, strike back for an extra 2d6 lightning.",
        "16,000"
       ],
       [
        "**Founder's gilded laspistol** (very rare pistol)",
        "Castor",
        "+2 to hit and damage, 2d6, +2 more to hit if you didn't move. Once per long rest, a hit can charm the target for a turn.",
        "15,000"
       ],
       [
        "**Castor's gold Founder's pin**",
        "Castor",
        "Opens any Vey family door. Once per long rest, advantage on Persuasion or Deception with a rich person.",
        "800"
       ],
       [
        "**Void-Warden breaching auger** (rare two-handed)",
        "Void-Warden",
        "2d6 piercing drill. A hit can grab the target and keep drilling it (1d6 each turn).",
        "6,000"
       ],
       [
        "**Hull-rivet gun** (rare)",
        "Void-Warden",
        "2d6 piercing, 60 ft. Slows the target; next to a wall, it nails them to it.",
        "5,500"
       ],
       [
        "**Vial-Cherub syringe-staff**",
        "Vial-Cherub",
        "1d6 reach weapon that can poison.",
        "900"
       ],
       [
        "**Gala derringer**",
        "Any reveller",
        "A tiny hidden two-shot pistol.",
        "500"
       ],
       [
        "**Clarity tonics**",
        "Vending machine, or 1–2 on a Prodigy",
        "One-use spells (section 9)",
        "750 / 1,250"
       ],
       [
        "**Vial of Pure Clarity** ×2 (Legendary)",
        "Harvesting the girl",
        "Random permanent gift (below)",
        "Unknown"
       ]
      ]
     },
     {
      "h": "The Vial of Pure Clarity (two in the world)"
     },
     {
      "p": "Give the vials from the GM screen (**Give items**, \"Vial of Pure Clarity\"). Nobody knows what one is worth: no shop stocks it, and any buyer's offer is a guess. The vial sits in the **Stims** tab of the sheet. When a player presses **Use**, the app rolls a d20 for a permanent gift. A gift they already have (darkvision from their species, a skill they're trained in, poison resistance) is rerolled automatically, so no vial is wasted."
     },
     {
      "ul": [
       "Both of you get a toast with the result. On your GM screen a purple card appears bottom-left. **🎲 Reroll** it, pick a different gift from the list, or **✓ Confirm** it.",
       "Confirming writes it onto their sheet. Ability scores, speed, max HP, saves and skills change for real, and every gift is added to their features text. Then a full-screen reveal plays on their screen, with a sound."
      ]
     },
     {
      "table": [
       [
        "d20",
        "Gift",
        "What it does"
       ],
       [
        "1",
        "**Warp-Quick**",
        "+3 to your initiative rolls. You move a heartbeat before anyone else."
       ],
       [
        "2",
        "**Iron Gut**",
        "Resistance to poison damage, and advantage on saving throws against being Poisoned."
       ],
       [
        "3",
        "**Shadow of the Gala**",
        "Proficiency in Stealth."
       ],
       [
        "4",
        "**Not Today**",
        "Once per long rest, when you drop to 0 HP but aren't killed outright, you drop to 1 HP instead."
       ],
       [
        "5",
        "**Navigator's Gift**",
        "They choose any level 3 power on their Spells tab (a dropdown appears there). They can cast it once per long rest without a slot, and it never risks Perils of the Warp."
       ],
       [
        "6",
        "**Violet Sight**",
        "Darkvision 60 ft. Your pupils glow faint violet in the dark."
       ],
       [
        "7",
        "**Warp-Sight**",
        "Blindsight 10 ft: you perceive anything within 10 ft, invisible or not, even blind."
       ],
       [
        "8",
        "**Navigator's Glimpse**",
        "Once per long rest, as a bonus action, you gain truesight 60 ft for 1 minute."
       ],
       [
        "9",
        "**Fleet of Foot**",
        "Your walking speed increases by 5 ft."
       ],
       [
        "10",
        "**Tonic-Hardened**",
        "Your max HP increases by your level, and by 1 more every level you gain."
       ],
       [
        "11",
        "**Iron Mind**",
        "Proficiency in one saving throw you lacked."
       ],
       [
        "12",
        "**Clarity of Sight**",
        "Proficiency in Perception."
       ],
       [
        "13",
        "**Read the Room**",
        "Proficiency in Insight. You see the price of people."
       ],
       [
        "14",
        "**Psychic Callus**",
        "Resistance to psychic damage."
       ],
       [
        "15",
        "**Unshaken**",
        "Advantage on saving throws against being Frightened."
       ],
       [
        "16",
        "**Whisper-Link**",
        "Telepathy 30 ft: you can speak mind to mind with any creature that knows a language."
       ],
       [
        "17",
        "**Warp Step**",
        "Once per long rest you can cast Misty Step without a slot or components."
       ],
       [
        "18",
        "**Foresight Flinch**",
        "Once per long rest, when you fail a saving throw, you can reroll it and must use the new roll."
       ],
       [
        "19",
        "**Ever-Awake**",
        "You can't be surprised while you're conscious."
       ],
       [
        "20",
        "**The Market Provides**",
        "+2 to one of their six ability scores (Str, Dex, Con, Int, Wis or Cha), picked at random among those under 19, max 20. You can switch it to another ability on your GM card before confirming. The jackpot."
       ]
      ]
     },
     {
      "p": "No price beyond Pim. Their eyes catch the light violet for a moment when the gift lands."
     },
     {
      "h": "Other rewards"
     },
     {
      "ul": [
       "**Free repairs** for their ship (Ironjaw's crew fits the drive in 3 days) and **a free month of docking**.",
       "Loose Thrones from the rooms (1d6 × 10 per room), the vault (4,000₮), throne fittings (600₮ to Granny Ferris), a case of real wine (200₮), and Ilsabet's ring (her family seal: a clue first, money second).",
       "**The star-map clue** from Ilsabet's log, and Ironjaw's son's coordinates (she'll want to go there someday).",
       "**Ironjaw's friendship:** from now on she warns them whenever someone asks about their ship.",
       "**The tourists:** saving Junia Quill knocks 1 off their bank debt clock. Saving Percival means Strand owes them a favour. Tobble's recording makes them famous for a day (advantage on one Persuasion roll on Footfall). Kettle, the tour pod's pilot, will sell them the pod for 300₮."
      ]
     },
     {
      "h": "What they read (read these out)"
     },
     {
      "p": "**Ilsabet's log** (in her lap; it's in pilot's code: Investigation DC 14, or Silvian helps (he reads pilot's charts)):"
     },
     {
      "read": "\"Day 311. The Lord-Captain's man came aboard at Port Wander with a letter in the old handwriting. He asked for the Ashgrave route. I told him the Ashgrave pilot took that route to his grave. He smiled and said, 'Yes. He did.'\"\n\"Day 318. Something is singing past the Maw. Grandfather says the guests love it. My eye won't close. The verse in the letter is a course: seventh light, three to the dark. At the hundred and twelfth, the Singer waits, under an eye that never blinks.\"\n\"Day 320. The Lord-Captain's man has promised Grandfather a market that never ends. He wants me to steer for the singing star. I won't. If you're reading this, I didn't.\""
     },
     {
      "p": "This is the next piece of the star map: **\"under an eye that never blinks\"**. Put next to the hymn-book's verse, it gives the first full leg of a route. When Garrus touches the log, he feels the same faint pull from the Warp he felt from the hymn-book."
     },
     {
      "p": "**The radio log** (room 5):"
     },
     {
      "read": "\"Scout ship Hesper's Due, Lieutenant Cael Mabrenn. Position follows. We've found the source of the singing. It's not a signal. It's a voice. It's beautiful. We're following it in. Tell Mother I'm sorry. Tell her I'll be home for—\" (static)"
     },
     {
      "h": "Back to Ironjaw"
     },
     {
      "p": "The drive goes on the tug. If Garrus gives her the message, play it quiet. She reads it twice. {{\"Get out of my office.\"}} Later that night a bottle of real amasec shows up at their ship (the Vox is loaded)."
     },
     {
      "h": "If they skip the yacht or sell out"
     },
     {
      "ul": [
       "**Sell the drive to Strand:** 3,000₮. Ironjaw hears within a day; no free repairs, no free docking, full price forever.",
       "**Pay Nix to fetch the drive for them:** 1,000₮ on top of her fee. They miss the logs, and Castor is still out there (he'll be back with a new yacht and a new sales pitch).",
       "**Take Castor's deal:** any crew there draw on him themselves. If they really go through with it, it's a campaign-changing betrayal: stop and talk about it.",
       "**Never go:** Strand strips it in 3 days. Tobble's last recording shows up for sale in the night market. Repairs cost 6,000–8,000₮."
      ]
     }
    ]
   },
   {
    "id": "9-the-tonic-menu",
    "title": "9 · The tonic menu",
    "blocks": [
     {
      "p": "Sold by the vending machine in the tonic bar (room 4), for Thrones. In the app: Shops → **The Clarity Bar (vending shrine)**. After the yacht, the night market in the Hush sells one random tonic at 1,000₮ each visit."
     },
     {
      "p": "**How a tonic works:** drink it as a bonus action. Within the next minute, cast its spell once as an action (no components; save DC 15, spell attack +7). Afterward roll a d20: on a 1, gain 1 Insanity and hear three notes for an hour."
     },
     {
      "table": [
       [
        "Tonic",
        "Spell",
        "Level",
        "What it does",
        "Price"
       ],
       [
        "Spark",
        "Lightning Bolt",
        "3",
        "100-ft line, 8d6 lightning, Dex save for half",
        "750"
       ],
       [
        "Kindle",
        "Fireball",
        "3",
        "20-ft radius up to 150 ft away, 8d6 fire, Dex save for half",
        "750"
       ],
       [
        "Lullaby",
        "Hypnotic Pattern",
        "3",
        "30-ft cube; anyone who fails a Wis save is dazed and does nothing for up to a minute",
        "750"
       ],
       [
        "Molasses",
        "Slow",
        "3",
        "Up to 6 enemies make a Wis save or move and act at half speed for a minute",
        "750"
       ],
       [
        "Encore",
        "Mass Healing Word",
        "3",
        "Up to 6 allies heal 2d4+3 each (bonus action)",
        "750"
       ],
       [
        "Hailstorm",
        "Ice Storm",
        "4",
        "20-ft radius, 2d10 bludgeoning + 4d6 cold, Dex save for half",
        "1,250"
       ],
       [
        "Undertow",
        "Evard's Black Tentacles",
        "4",
        "20-ft square of grabbing tentacles: 3d6 and restrained on a failed Str save",
        "1,250"
       ],
       [
        "Doorway",
        "Dimension Door",
        "4",
        "Teleport up to 500 ft, bringing one friend",
        "1,250"
       ],
       [
        "Gone",
        "Greater Invisibility",
        "4",
        "Invisible for a minute, even while attacking",
        "1,250"
       ]
      ]
     }
    ]
   },
   {
    "id": "10-tonight-s-fights-and-how-hard-they-ar",
    "title": "10 · Tonight's fights and how hard they are",
    "blocks": [
     {
      "p": "**On Footfall it's just Antonio and Garrus** (the Coffin Stack fights are built for two). **On the Lament it's Antonio and Garrus (6), Polly and Silvian (6), plus Talia (7) if they kept Dask or Gaius (6) if he's gone**: five characters. With five ticked, the app sets the yacht fights one step up (Tougher: the gala gets 5 Revellers, then 4 on the galleries; Nix brings 5 Scavengers, the hold 3), and Castor comes out As written (section 7). Every map below knows this group, so with those four ticked in **⚔ Encounter → Who's here** the app sets each fight to the step in the table. Only the two players (cousins left home)? Untick the cousins and everything gets lighter on its own."
     },
     {
      "table": [
       [
        "Fight",
        "Map (🗺 Maps, search)",
        "Enemies (all in the Bestiary)",
        "Step",
        "How hard"
       ],
       [
        "The cleaners (room 14C), on the way in",
        "\"Coffin Stack\"",
        "**Mr. Spotless** + **1 Choir Whisperer**, **1 Choir Fanatic**, **4 Choir Cultist**, +2 from the van (wave)",
        "As written (for two)",
        "Medium, about 20 minutes. Skipped if they scare or talk past them. They run when both Whisperers drop."
       ],
       [
        "The recruiter's crew, on the way out",
        "\"Coffin Stack\", wave \"On the way out: the recruiter's crew\"",
        "**Bounty Hunter** + **4 Underhive Ganger**",
        "As written (for two)",
        "Easy to medium. Two down and the rest run. Back to back with the cleaners, so the pair together is about one hard fight."
       ],
       [
        "Nix (only if they insult or attack her)",
        "\"Saint Ossian's Lament (derelict yacht)\"",
        "**Crowmother Nix** + **4 Rustcrow Scavenger** (5 with five)",
        "Tougher with five",
        "Medium. Nix gives up at half HP."
       ],
       [
        "The gala (Promenade)",
        "\"Lament: the Founder's Promenade\"",
        "**4 Gilded Reveller** + **Third-Eye Prodigy**, then **3 Gilded Reveller** on the galleries (5 and 4 with five)",
        "Tougher with five",
        "Medium: lots of weak enemies. Skipped if they use the servants' door."
       ],
       [
        "Strand's men (race at 3)",
        "Same map, wave \"Strand's men\"",
        "**4 House Trooper**",
        "As written",
        "Easy. They retreat at half strength, and talking works."
       ],
       [
        "Cargo hold",
        "\"Saint Ossian's Lament (derelict yacht)\"",
        "**2 Rustcrow Scavenger** (3 with five)",
        "Tougher with five",
        "Talk them down (DC 12)."
       ],
       [
        "Engine room (only if they touch the girl)",
        "\"Lament: the engine room\"",
        "**Void-Warden** + **Vial-Cherub** (+3 **Gilded Reveller** if Castor's alarm is full)",
        "As written",
        "Hard for one monster: two drill hits are about 32 damage, about 50 once it's enraged. **Keep Silvian off its front.** It stops if everyone backs 30 ft away from the girl."
       ],
       [
        "**Castor (boss)**",
        "\"Lament: the Founder's sanctum\"",
        "**Patriarch Castor Vey, the Founder** + **2 Gilded Reveller** + **Third-Eye Prodigy** (+2 twice from his room trick)",
        "As written with five (the app picks it)",
        "Hard, as a boss should be. Section 7 has the numbers and the safety valves."
       ]
      ]
     },
     {
      "h": "So nobody gets wiped"
     },
     {
      "ul": [
       "A realistic night is **three fights**: the cleaners, the gala (or the engine room), and Castor. Skip the optional ones if the clock is past 2:00.",
       "**The short rest** while the drive comes out (section 6) is the party's heal before the boss. Remind them.",
       "They're getting Heroic Inspiration on every long rest. Crake's \"Doorway\" tonic and the Clarity Bar's \"Encore\" (mass heal, 750₮) are the panic buttons.",
       "When someone drops to 0, Castor stops to gloat instead of finishing them: {{\"Write that down, someone. That's what the market thinks of you.\"}}",
       "Mid-fight, **Easier +** in ⚔ Encounter drops the step at once and keeps the damage already done."
      ]
     }
    ]
   },
   {
    "id": "11-the-cousins-in-combat-how-it-works",
    "title": "11 · The cousins in combat: how it works",
    "blocks": [
     {
      "p": "Out of combat you voice Polly and Silvian. In combat, each player also runs one cousin: their own character plus one more token."
     },
     {
      "h": "Already set for tonight"
     },
     {
      "ul": [
       "Polly and Silvian join at the Claw (press **↩ Bring back** on both there; until then they're On ship and Footfall fights are set for two). **Talia also comes if they still have Dask, and Gaius stays to guard him. If Dask is sold or handed to Talia, Gaius comes instead and Talia stays.** You run Talia or Gaius unless you hand them to a player.",
       "**Polly is run by Garrus's player (Gabe). Silvian is run by Antonio's player (Izzi).**"
      ]
     },
     {
      "h": "To change who's coming or who runs whom (GM screen)"
     },
     {
      "ol": [
       "**Bring a cousin along, or leave one home:** on the Party list, each companion has a button: **🚀 Leave on ship** or **↩ Bring back**. On the ship means no map token, no initiative, and not counted in Who's here.",
       "**Hand a cousin to a player:** click the cousin's name in the Party list (or their token on the map) to open their drawer, then open its **Controls** tab. There is **RUN IN COMBAT BY**, a dropdown with every player character. Pick one. The party card then says \"Run by Antonio\" (or Garrus).",
       "**Take a cousin back:** same dropdown, pick **You (GM)**. You can do this in the middle of a fight; it takes effect straight away.",
       "The dropdown warns you if a player \"already runs\" someone, but it doesn't stop you. One player can run both cousins if the other has to leave early."
      ]
     },
     {
      "h": "What the players see and do"
     },
     {
      "ul": [
       "On the map, they can **drag their cousin's token** exactly like their own.",
       "**Clicking the cousin's token** opens that cousin's actions panel: Loadout (weapons, with \"Target on map\"), Spells (Polly's ranger spells), Features, Stims and Skills, plus a \"Full sheet\" link.",
       "Their party panel shows the cousin under **\"Yours to command\"** with an **Actions** button. The other player sees \"Run by Garrus\" (or Antonio).",
       "**Initiative:** each cousin rolls and has its own place in the order. The player who runs it can type its initiative in, like their own.",
       "**Damage:** you apply enemy damage to a cousin the same way as to anyone. The player sees the HP change.",
       "Out of combat nothing changes: you can leave the setting on all night."
      ]
     },
     {
      "h": "Before the first fight on the Lament (one minute)"
     },
     {
      "ol": [
       "At the Claw, press **↩ Bring back** on Polly and Silvian. Load the map. In **🛠 Map tools**, press **👥 Place the party** (everyone not left on the ship). Polly's and Silvian's tokens appear with the others.",
       "Open **⚔ Encounter** and check **Who's here** shows Antonio, Garrus, Paulianus and Silvian. That's what sets the difficulty.",
       "Ask Izzi and Gabe to click their cousin's token once, so they've seen the panel before it matters."
      ]
     }
    ]
   },
   {
    "id": "12-random-events",
    "title": "12 · Random events",
    "blocks": [
     {
      "p": "The tug and Lament tables are quick moments. The Flophouse Row ones are small storylines, because these two will try to make money off anything. All of them also live in the app as standing tables for these places, so they come back every visit. Each has a 🎲 Roll button on the Tonight's session page."
     },
     {
      "gm": "**How to run one:** read the first line out loud and stop there if nobody bites. If they start working an angle, 💰 lists the likely ones with the roll and the pay. Each pays once, about 50 to 300₮. If they try something that isn't listed, call it DC 13 for 2d6 × 10₮. On a failed roll, or as soon as they get greedy, **the catch** happens. **Tonight:** one quick scene costs nothing; spending an hour on it is Strand's race +1."
     },
     {
      "h": "Flophouse Row street events (d8)"
     },
     {
      "ol": [
       "**Micro-living open house.** Dreyvn Glass of Zealow Realty, in a sash, leads six couples through a single coffin bunk: {{\"Cozy, walkable, steps from the reactor. Three hundred thousand Thrones, and that's a steal in this market.\"}} The couples start a bidding war. One asks Antonio if he's the seller.\n**Behind it:** Glass doesn't own the bunk. He rented it this morning for 3₮. He takes a 50₮ \"holding deposit\" from everyone and will be gone by supper.\n💰 **\"Yes, I'm the seller.\"** Deception DC 13: all six couples hand over 50₮ deposits (300₮).\n💰 **Shake down Glass.** Insight DC 12 spots the con. Intimidation DC 12, or the badge: he hands over 150₮ and offers to go halves on the next one.\n💰 **Save the couples.** No cash, but the Pellings work the fuel dock and \"lose\" Strand's paperwork: skip the next tick of Strand's race.\n**The catch:** When they come out of the Coffin Stack, six couples are on the street with their luggage and the same key. Persuasion DC 14 (\"there's a short delay on completion\"), or give the money back, or Heat +1.\n**Keep it running:** \"The deposit scam\" (Scams page)",
       "**Rent-a-Saint.** Dobb Halloway, a man in a cardboard halo, blesses bunks for 5₮ and un-blesses your neighbour's for 10₮. Big Renna and Ferko are about to knife each other over a \"blessing dispute\".\n**Behind it:** Both of them have paid Dobb. He's blessed and un-blessed the same bunk eleven times today. Mother Sabine's priests can't get out of their shrine, so nobody else is doing blessings.\n💰 **Break it up.** Persuasion DC 12. The Row has a whip-round: 40₮.\n💰 **Sell better blessings.** Antonio with the badge and a servo-skull: Deception or Religion DC 13, 2d6 × 10₮ from the queue. If Garrus uses Healing Hands in public, no roll: the street goes silent and leaves 200₮.\n💰 **Rob the saint.** Intimidation DC 11: 80₮, all in the halo.\n**The catch:** They now have twelve followers who won't go home and ask what to do about everything. One mother brings her son to be blessed. He's humming three notes.\n**Keep it running:** \"The blessing racket\" (Scams page)",
       "**The rent strike.** Forty bunkers with placards are picketing \"dynamic pricing\" (the rent goes up while you sleep). Odalys Krupp, with a megaphone, wants the party to sign the petition. Refuse, and they boo and someone throws a shoe.\n**Behind it:** A cogitator in Nessa's lobby called YieldSaint sets the rent for every landlord on the Row. Nessa wants the strike gone. The strikers have 240₮ in a bucket.\n💰 **Work for Nessa.** She pays 150₮ if they go home: Persuasion or Intimidation DC 14 on Odalys. (If they signed first, Nessa tells them nothing for free.)\n💰 **Work for the strikers.** 100₮ from the bucket if the rent is frozen: talk Nessa round (DC 13), or break or re-set YieldSaint (Athletics or Tinker's DC 13).\n💰 **Collect \"union dues\".** Deception DC 13: 120₮.\n**The catch:** Caught playing both sides, forty people sit down on the stairs: the cleaners paint over one more clue in 14C. If they won it for the strikers, plant pots rain on the recruiter's crew: one Underhive Ganger is out before round 1.\n**Keep it running:** \"Tenants' union dues\" (Scams page)",
       "**Gig courier.** A servitor in a SwiftGrot cap delivers a cold stew to the wrong coffin, rates Antonio **one star** and rolls off. Until he fixes it, every shopkeeper on Footfall can see he's a one-star customer (+10% prices).\n**Behind it:** The servitor has nine more bags and a broken map. Ratings are kept by Snib, a bored Gretchin on the other end of its vox, and Snib can be bought.\n💰 **Fix the rating.** 20₮ to Snib, or Tinker's or Intelligence DC 13 on the servitor.\n💰 **Sell stars.** Persuasion DC 13: three shopkeepers pay 50₮ each for five stars, or for one star on the shop next door.\n💰 **Deliver the nine bags.** 90₮ in tips. The last one is for a Bounty Hunter waiting in an alley with four gangers and a picture of Antonio. They can't be surprised by the recruiter's ambush now, and they can hit it first.\n**The catch:** Anyone who delivers a bag is now a SwiftGrot \"partner\". The cap can't be returned. Snib voxes at the worst possible moment: {{\"You got a pickup.\"}}\n**Keep it running:** \"Five-star reviews\" (Scams page)",
       "**The guard board.** {{\"GUARDS WANTED. 100₮ A DAY. BRING YOUR OWN GUN, ARMOUR AND BLOOD.\"}} A queue of sad hard men, and a foreman called Holt Brasko with a clipboard.\n**Behind it:** The client pays Brasko 300₮ a man and he pays them 100. The client is Factor Strand, who needs bodies for his shuttle to the yacht.\n💰 **Sign on and walk off.** Deception DC 12: 100₮ each up front. Strand's men will know their faces later.\n💰 **Cut out Brasko.** Tell the queue what he keeps (Persuasion DC 14) and they walk. Brasko pays 200₮ to make it stop. Strand is short of men: skip the next tick of his race.\n💰 **Hire one.** 100₮ gets Corporal Dunn, who stands on the tug's dock and \"watches it\". He won't fight, but he'll Vox if Strand's men turn up.\n**The catch:** Brasko sends 2 Spine Knuckles for his money, and they're very polite about it. Paying them 50₮ each works better than hitting them.\n**Keep it running:** \"The guard agency\" (Scams page)",
       "**The doom-scroller.** Wendell Frix in bunk 9A reads the Ledger feed out loud to nobody: Strand's shares are up, Ledger loans are 229%, and {{\"Founding Memberships are BACK, by popular demand.\"}} Strand's shuttle has been fuelling since dawn.\n**Behind it:** Wendell is reading tomorrow's prices. His slate is a stolen Ledger House one, ten minutes ahead of the public board. He has never thought of using it. He just likes being upset first.\n💰 **One quick trade.** Stake up to 200₮ at the kiosk on the corner. Investigation DC 14: it doubles. Fail: it's gone.\n💰 **Bet against Strand.** Up to 300₮ that he won't get the yacht's drive. It pays double if they bring the drive home themselves.\n💰 **Take the slate.** Wendell sells it for 50₮ and a hug. Brass Uncle pays 200₮. The Ledger House would pay to know who has it.\n**The catch:** Win anything and Auditor Venn voxes the next day: {{\"Congratulations on your foresight. Today is the day we discuss it.\"}} He wants half, or the debt clock goes up by 1.\n**Keep it running:** \"The insider slate\" (Scams page)",
       "**The recruiter is watching.** Across the row, the smiling recruiter is on his vox, looking right at them. He waves. {{\"Servus Ben Doveris! Rock star! Your access codes bounced. Let's circle back.\"}} Then he's gone into the crowd.\n**Behind it:** He owes Amazeon one stolen ship by tonight or he's \"let go\", out of an airlock. He's desperate enough to pay for codes. His crew is already moving into place (wave \"On the way out: the recruiter's crew\" on the Coffin Stack map).\n💰 **Sell him Strand's shuttle.** Deception DC 15: he pays a 150₮ \"referral bonus\", his crew goes after Strand instead, there's no ambush, and Strand's race goes down by 1.\n💰 **Sell him more fake codes.** Deception DC 13: 100₮ now. The ambush still happens, and he takes it personally.\n💰 **Run him down.** Athletics DC 14: 120₮ and his slate. It has the real codes of three ships, and each captain pays 75₮ to get theirs back.\n**The catch:** If a roll fails, he's rattled and brings a friend: add 1 Underhive Ganger to the ambush.",
       "**Three notes in the pipes.** Every bunk on Tier C hums three notes at the same moment, then stops. Nessa, without looking up: {{\"Pipes.\"}}\n**Behind it:** The cleaners up in 14C hum into an old speaking tube each time they paint over a line. It comes out in every bunk. The guests are complaining, and Nessa's 4.97 stars are in danger.\n💰 **\"Fix\" the pipes.** Nessa pays 60₮. Investigation DC 12 finds the tube, and stuffing a sock in it works.\n💰 **Sell an exorcism.** Performance DC 12: twenty bunkers at 5₮ (100₮).\n💰 **Listen in.** Through the tube they hear Mr. Spotless: {{\"Finish the wall before the guests read it.\"}} Now they know who's up there, and they can surprise him.\n**The catch:** Whoever puts an ear to the tube: Wisdom save DC 12 or 1 Insanity. If they sold an exorcism, the humming starts again while they're still counting the money."
      ]
     },
     {
      "h": "On the tug out (d6)"
     },
     {
      "ol": [
       "Hold music. Silvian insists the tug has \"the good vox\". It only plays the Ledger House's hold music: \"Your debt is important to us. You are caller number... four hundred... and twelve.\" For the whole trip.",
       "Space toll. An Ork toll-drone pulls alongside: \"SPACE ROAD TAX. TWENTY FRONES.\" Silvian outflies it (Dex DC 12), or they pay, or it slaps a parking clamp on the tug. The tug flies fine; it just honks every ten seconds until someone shoots the clamp off.",
       "Champagne debris. Frozen bottles from the yacht drift past the window. One is real amasec (150₮). Garrus's mag boots let him walk out on the hull and grab it (Athletics DC 10); anyone else, DC 15 or they're dangling on a tether.",
       "Overtaken. Strand's shuttle flashes past, all cream and gold, and its pilot says on the open channel: \"On your left.\" (If Strand's race is at 1, it's behind them instead, and Silvian floors it: they arrive first.)",
       "Space-sick. Polly throws up in his helmet. He blames the sandwiches. His Founding Member pin floats off; catching it is a Dex DC 10. If nobody catches it, Polly sulks: disadvantage on his first attack aboard, and he can't use the servants' door.",
       "A beacon. Nix's little tour pod is drifting loose with its pilot, Kettle, inside, out of fuel and terrified. Towing it costs ten minutes. Kettle tells them three tourists are still alive in the radio room, and one of them is \"a Strand\"."
      ]
     },
     {
      "h": "Aboard the Lament (d10)"
     },
     {
      "ol": [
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
     },
     {
      "p": "The Footfall street events, fights and rumour tables from earlier sessions are still in the app (🍺 Rumours over the map, and at the bottom of the Tonight's session page)."
     }
    ]
   },
   {
    "id": "13-vox-endings-and-table-tools",
    "title": "13 · Vox, endings and table tools",
    "blocks": [
     {
      "h": "Vox ready on the GM screen (Vox tab)"
     },
     {
      "p": "The new ones start with **\"S6\"**. The Lament ones from last week's prep (Castor live 1–4, Nix, Strand, the endings) are relabelled S6 too. The spent ones (Grubnatz, Venn, the cousins asking to come) are gone."
     },
     {
      "ul": [
       "**Flophouse Row:** Nessa's check-in message · the cleaners' van (Antonio only, after 14C)",
       "**The Claw:** Ironjaw: no pilot · Silvian: family rate · Oskar: Strand's shuttle fuelled (send at the start) · Oskar: it just left (race 2) · Strand: have you seen my nephew? (race 2)",
       "**The yacht:** the Founder's welcome · Nix · the servants' door reader (Polly's pin) · Castor: a bronze member · Castor live 1–4 · Strand's permit (race 3) · Antonio only: the sanctum",
       "**Side threads (section 14):** S6 Pit · fight 2 promo · S6 Brennick: no hard feelings (Antonio and Garrus)",
       "**After:** Ironjaw: thank you · Antonio only: she sang beautifully · Thank you for bringing her home · Nessa: your review"
      ]
     },
     {
      "h": "Back at the Claw"
     },
     {
      "ul": [
       "The drive goes on the tug's clamp; Silvian flies it home. Ironjaw's crew fit it in 3 days: free repairs and a free month's berth.",
       "If Garrus gives Ironjaw her son's message, play it quiet. She reads it twice. {{\"Get out of my office.\"}} Later that night a bottle of real amasec shows up at their ship (Vox \"Ironjaw: thank you\").",
       "If they bring Percival back, Strand owes them a favour. If they bring Junia Quill back, knock 1 off the debt clock."
      ]
     },
     {
      "h": "Ending the night (pick one)"
     },
     {
      "ul": [
       "**After the yacht:** as the tug pulls away, every light on the dead yacht comes on at once, the big-band record starts again, and on every channel a voice that isn't Castor's: {{\"Thank you for bringing her home.\"}} Cut.",
       "**If they never got there:** end on the tug ride out. The violet light in the dome turns toward them. {{\"Welcome, Founder.\"}} Cut.",
       "**The review:** back at their ship, Antonio gets a Vox from the Coffin Stack: {{\"Thanks for staying at 14C! Your host left you a review: ONE STAR. Guests did not complete checkout chores. Guests brought a cult.\"}} Cut."
      ]
     },
     {
      "h": "Names on the fly (d10)"
     },
     {
      "ol": [
       "Mags Ottenbrau",
       "Brother Fenn",
       "\"Two-Shots\" Darr",
       "Pell Hask",
       "Old Sorrow",
       "Teska Vane",
       "\"Rat-King\" Ollo",
       "Dorrit Vey (a Founder's widow)",
       "Snikrot the ticket grot",
       "Lady Amalthea Crane (Founding Member #3)"
      ]
     },
     {
      "h": "After the session"
     },
     {
      "p": "Nothing to type: the Wednesday transcript job logs it. Say out loud at the table what they read on Crake's wall, which door they used, what happened to Pim, whether Castor is dead, and whether Ironjaw got her son's message."
     }
    ]
   },
   {
    "id": "14-if-they-wander-the-side-threads",
    "title": "14 · If they wander: the side threads",
    "blocks": [
     {
      "p": "The Lament is tonight's job, and you're steering them there. But if they detour first, every open thread below is ready: a map with the enemies already placed (🗺 Maps, search the name, \"Place the planned enemies\" ticked) and set for whoever is ticked in **⚔ Encounter → Who's here**. On Footfall that's just Antonio and Garrus, and the numbers below are for the two of them."
     },
     {
      "p": "**The lever that pulls them back:** every side trip they take before the yacht puts **Strand's race +1**. Say it out loud the first time: Oskar on the Vox, {{\"Strand's shuttle is fuelling. Just saying.\"}} At race 2 his shuttle leaves (section 1)."
     },
     {
      "table": [
       [
        "Thread",
        "Map (🗺 Maps, search)",
        "Enemies placed for Antonio and Garrus",
        "How hard"
       ],
       [
        "Wazbolt's contract",
        "\"Wazbolt's Kustom Shop\"",
        "**Wazbolt the Mek** + **2 Gretchin**; wave: **2 Ork Boy**",
        "Easy. The hard part is taking him alive."
       ],
       [
        "Gristle's banner (Da Rusty Fangz' bunk-hull)",
        "\"The Pit (Ork bar and fight ring)\": out the back door",
        "Yard: 1 **Ork Boy**, 1 **Gretchin**, 2 **Attack Squig**. Hold (asleep): 3 **Ork Boy**, 4 **Gretchin**. Bunk: **Gorbad Bigmouf**, 1 **Ork Boy**",
        "Easy, medium, medium. Hard if they wake everyone at once."
       ],
       [
        "Gristle's banner (the ring)",
        "\"The Pit (Ork bar and fight ring)\", wave \"Gorbad in the ring\"",
        "**Gorbad Bigmouf** alone, one fighter",
        "Medium for one character."
       ],
       [
        "They swing at Gitgrabba",
        "\"The Pit (Ork bar and fight ring)\", wave \"They swing at Gitgrabba\"",
        "**Kaptin Gitgrabba**, 2 **Ork Boy**, 3 **Gretchin**",
        "Hard. He calls it off at half HP."
       ],
       [
        "Pit fight 2: Squig Stampede",
        "\"Pit ladder 2: Squig Stampede\"",
        "**6 Attack Squig** + **1 Bomb Squig**",
        "Easy and loud. The Bomb Squig is the danger."
       ],
       [
        "The Choir comes for Dask",
        "\"The Claw docks\", wave \"The Choir comes for Dask\"",
        "**Choir Whisperer** + **1 Choir Cultist**",
        "Easy. Only if they leave him with Gaius alone overnight."
       ],
       [
        "Mother Sabine: the Hush",
        "\"The Hush (dark lower decks)\"",
        "**4 Hush Mutant** (hidden)",
        "Easy. Or pay the smugglers 50₮."
       ],
       [
        "Mother Sabine: the singing room",
        "\"The singing room (flooded reactor hall)\"",
        "**Brother Hollis**, **2 Choir Whisperer**, **4 Deck Militiaman**, **2 Remade** rise in round 2. Or the Wardens outside.",
        "The Wardens have the place under siege: it's a whole session. Quest log → Mother Sabine → Running it. Don't start it AND the Lament in one night."
       ]
      ]
     },
     {
      "h": "Wazbolt's contract (Ledger House collections)"
     },
     {
      "p": "Stacy's contract, as they took it: Wazbolt owes the Ledger House **3,000₮**. Bring him in alive and he works it off in a cage over the docks, and they get the full fee; if he dies, half. One crew per contract. He's at his **Kustom Shop**, a shack welded out of a crashed Ork fighter next to the Pit."
     },
     {
      "p": "A Gretchin assistant is on fire when they arrive (it's fine, it happens). Wazbolt is thrilled to see customers, then sees the Ledger House seal and hides behind an engine."
     },
     {
      "p": "{{\"Look, look. I ain't got da teef. I spent it on a coil. Off dat big gold yacht, da dead one. I been ON it, see? Da drive's still in dere. I know how ta pull it wivout it goin' BOOM. You lose dat paper, I tell ya how. An' I fix yer ship. Free.\"}}"
     },
     {
      "ul": [
       "**His deal is real:** if they take it, they get **advantage on pulling the drive** in the engine room (same as bringing Dask), and he fixes the *Reckoner* for free later. Stacy is unhappy: the Ledger House debt clock +1.",
       "**Talking him in:** Intimidation DC 12 and he folds; Persuasion DC 14 and he comes quietly if they promise to \"lose\" some of the paperwork at the bank.",
       "**If it's a fight:** he throws Stikkbombs and runs for the back room (his stash). The leaking engine on the east side is a hazard. To take him alive, drop him with a melee hit and say he's knocked out, or grapple and tie him up (he's only Str 14).",
       "**Wave \"Gitgrabba's boyz\"** (⚔ Encounter): round 3, or when Wazbolt drops below half. Three Ork Boyz vault the fence for the Kaptin's mek. Showing the contract, or Wazbolt already tied up, plus Persuasion or Intimidation DC 13, and they stand around arguing instead.",
       "**Fallout:** if they cage him, Gitgrabba is cold to them (the banner job price drops to 1,000₮). The Pit's repairs now cost money."
      ]
     },
     {
      "h": "Gristle's banner"
     },
     {
      "p": "**Where it is:** over **Gorbad Bigmouf's bunk**, in **Da Rusty Fangz' bunk-hull**, a wrecked Ork lander out the **back door of the Pit**. It's all one map: the Pit, extended east. The yard, the hold and the bunk start hidden."
     },
     {
      "p": "**What the party knows:** only Sister Gristle's side. {{\"Gitgrabba's got a banner that was mine. They stole it from me.\"}} So they'll walk in thinking the Kaptin has it."
     },
     {
      "ul": [
       "**Sister Gristle** is right: under the Orky paint it's the battle standard of her old squad of Battle Sisters. Gitgrabba's boyz took it years ago and her Order threw her out for losing it. She pays with the **Saint's Second Skin**.",
       "**Kaptin Gitgrabba** hasn't got it any more: {{\"Da Rusty Fangz won me banner at dice. CHEATED. I fink.\"}} He pays **2,000₮**, something shiny and an Ork favour.",
       "**Da Rusty Fangz** won it at dice (Grubnatz slipped them loaded ones). Gorbad charges admission: **BANNER VIEWIN 5 TEEF. NO REFUNDZ.**"
      ]
     },
     {
      "p": "**Proof (GM only):** Investigation or Religion DC 13 on the banner shows a stitched saint under the red paint and a list of names, the last one **Sr. Gristle**."
     },
     {
      "p": "**If they fight (they will),** run it in three bites:"
     },
     {
      "ol": [
       "**The yard.** One Ork Boy on his rounds, a Gretchin lookout, two squigs asleep in a pen by the ramp. Gunfire here wakes the hold.",
       "**The hold.** Launch \"The hull wakes up\". They were asleep: disadvantage on initiative, first turn spent standing up. The doorway is the party's friend: only one or two Orks reach them at a time.",
       "**Gorbad's bunk.** Launch \"Gorbad gets out of bed\". Below half HP he offers the ring: one on one, winner keeps the banner. When he drops, the rest stop fighting."
      ]
     },
     {
      "ul": [
       "**If they swing at Gitgrabba first:** launch \"They swing at Gitgrabba\" (Kaptin, 2 Ork Boyz, 3 Gretchin). At half HP he laughs, calls it a good scrap and points at the back door. If both characters go down, they wake in the squig pen with 1 HP and 200₮ lighter.",
       "**Sneaking:** through the hold is Stealth DC 13 for the group. Or climb the scrap pile (Athletics or Acrobatics DC 12) to the pipe gantry 10 ft up, then Stealth DC 11; it ends right above the banner.",
       "**Not fighting:** best of three at dice for a 300₮ stake, or Gorbad in the ring.",
       "**Taking it:** one action. On the map, click **The banner** and pick who takes it. It goes into their gear."
      ]
     },
     {
      "p": "**Who gets it:**"
     },
     {
      "ul": [
       "**Gristle:** the **Saint's Second Skin**. AC 15 + Dex (max 2); once a day, when the wearer would drop to 0 HP, they drop to 1 instead. In the app: Shops, the Hacksaw Saint, back room, **Trade it**. It saves on the sheet and in the shop, and her back room stays open to them for good. Gitgrabba hears: the next Pit ladder fight gets **2 extra Ork Boyz** (\"for da banner fiefs\").",
       "**Gitgrabba:** 2,000₮, the shiny, the favour. Gristle won't serve them until they make it right.",
       "**Both (the clever one):** Orks only care about the paint. Someone paints a copy (Sleight of Hand or a painter's kit, DC 15). Gitgrabba gets the copy, Gristle gets the real one. If the roll fails, the copy says \"WAAGH\" backwards."
      ]
     },
     {
      "h": "Pit fight 2: Squig Stampede"
     },
     {
      "p": "Send the Vox \"S6 Pit · fight 2 promo\" if they're near the Pit. **1,000₮ a head**, anything goes, the only foul is hitting after {{\"ENUFF!\"}} Antonio and Garrus fight (the cousins aren't on Footfall). Snikrot the ticket grot takes bets (Garrus likes even money)."
     },
     {
      "ul": [
       "The map has two packs of 3 Attack Squigs (pen gate and far side) and one **Bomb Squig**.",
       "**The Bomb Squig** runs at whoever hit it last and explodes. Spotting which one is ticking: Perception DC 13.",
       "**Grubnatz's offer:** 25% of their winnings and he \"helps\". He spikes the squig feed: the squigs have disadvantage on attacks for the first 2 rounds. Mikko (Rokky's old coach) is in the crowd watching Grubnatz's hands. If they say no, Grubnatz bets against them.",
       "**After:** the announcer teases that **Logan Brawl** may headline next week."
      ]
     },
     {
      "h": "Dask's sale"
     },
     {
      "ul": [
       "**Venn:** 600₮, delivered unbound to his office at the Ledger House, no pickup.",
       "**Talia's buyer:** 800₮. GM secret: it's **Strand**. The handoff is at Strand's trading post. Strand wants Dask because Dask knows drives: if they sell him to Strand, **Strand's race +1**, and his men get advantage on pulling the drive.",
       "**Bring him to the yacht:** he's useful in the engine room (**advantage on pulling the drive**; he sabotaged theirs), and he stops humming the moment they board. He's terrified of the ship.",
       "**Leave him on the ship with only Gaius:** at night, wave **\"The Choir comes for Dask\"** on \"The Claw docks\" map. If the Choir gets him, the trail leads into the Hush (Mother Sabine's thread)."
      ]
     },
     {
      "h": "Mother Sabine (if they follow the clipboard)"
     },
     {
      "p": "Mr. Spotless's clipboard names the **Shrine of the Last Light**. If they go: run Sabine's pitch from the quest log (twelve faithful gone into the Hush, the rest hum three notes, 3,000₮ is all the shrine has). The Wardens have them surrounded, day 40, and that siege is its own session (Quest log → Mother Sabine → Running it). The maps are ready: \"Shrine of the Last Light\", \"The Hush\", \"The singing room\"."
     },
     {
      "p": "**Steering them back to the Lament** (use one or all):"
     },
     {
      "ul": [
       "Sabine can't pay until Sunday's collection. {{\"Come back after. They've been gone a month. God-Emperor forgive me, one more night won't change it.\"}}",
       "Antonio hears the three notes in a dozen heads in the nave, and under them, for the first time, a fourth note, high and violet. It's coming from outside the station, toward the dead yacht.",
       "Ironjaw on the Vox: {{\"Tug leaves in one hour. With you or without you. Strand's shuttle is warming up.\"}} (Strand's race +1.)"
      ]
     },
     {
      "h": "Brennick Saul, the gold-suit seller (recurring)"
     },
     {
      "p": "The membership seller they robbed and kicked in the jaw last week. He's back. He's always back. His jaw is wired shut, so he talks through his teeth, and he holds no grudge he can't sell. Roll for his latest grift every time they cross Footfall:"
     },
     {
      "h": "Brennick's next grift (d6)"
     },
     {
      "ol": [
       "\"Lament salvage futures\": shares in whatever the party pulls off the yacht. He's already sold 40% of their drive.",
       "He has a copy of the 14C key and is \"rent-to-owning\" Crake's bunk to a family of four.",
       "Knock-off violet \"Clarity\" in unmarked vials, 20₮ each. It's grape cordial. One in six is real (roll).",
       "A \"victim of crime\" donation tin with a painting of Antonio and Garrus as the villains. It's doing very well.",
       "DraftSquigz \"Bonus Bets\" referral codes. He wants a cut of their next Pit fight and calls himself their \"manager\".",
       "He's hired a lawyer-servitor and serves Garrus papers for \"one jacket, gold, emotional damages\". 50₮ makes it go away. For now."
      ]
     },
     {
      "p": "Vox: **\"S6 Brennick: no hard feelings\"** (to Antonio and Garrus) whenever you want him back in their lives."
     }
    ]
   }
  ]
 },
 {
  "id": "s7",
  "n": 7,
  "title": "Session 7 — The Free Vessel",
  "date": "2027-01-05",
  "pdf": "session-7-the-free-vessel.pdf",
  "sub": "GM run sheet · next game (date not set yet) · Party on the *Lament*: Antonio Sopranius (Bard 6, Izzi), Garrus Rook (Eldritch Knight 6, Gabe) and all three cousins, Gaius (Berserker 6), Polly (Gloom Stalker 6) and Silvian (Assassin 6) · Talia stays on Footfall and sells Dask · Money is Thrones (₮) only",
  "goals": [
   "Long rest on the ship; hear Talia out on night watch if they go looking",
   "Beat Strand's shuttle out of the gate and get aboard the Lament by one of the two doors",
   "Pull the drive; decide Pim's fate (rescue or harvest)",
   "Find Ironjaw's son's message and Ilsabet's log (the next piece of the route)",
   "Deal with Castor Vey, the Founder, and open vault 1-1-2"
  ],
  "clocks": [
   {
    "id": "s6-strand",
    "name": "Strand's race for the drive (3: his men board · 4: they go for the drive)",
    "size": 4,
    "filled": 2
   },
   {
    "id": "s6-alarm",
    "name": "Castor's alarm (2: live on every speaker · 3: no surprise in the sanctum · 4: staff meeting)",
    "size": 4,
    "filled": 0
   },
   {
    "id": "ctbzairm7",
    "name": "Ledger House debt: 40,000₮ due (one per month, 9 months)",
    "size": 9,
    "filled": 0
   }
  ],
  "sections": [
   {
    "id": "notes",
    "title": "Notes",
    "blocks": [
     {
      "p": "**How to use this:** it reads top to bottom in the order the night will probably go. Read-aloud text is in the tan boxes. Grey boxes are GM-only notes. Every enemy named in bold is in the app's Bestiary and already placed on its map. There are no statblocks in here on purpose. Sections 4 to 8 are the Lament from the Session 6 packet, updated for five and for what happened last game."
     },
     {
      "ol": [
       "Before you start: where they stopped, who's coming, the clocks",
       "Opening: the ground stop, the long rest, and Talia on night watch",
       "First shift: the Claw, the tug, and the race out",
       "The *Saint Ossian's Lament*: what it is",
       "The *Lament*: room by room",
       "Boss fight: Castor Vey, the Founder",
       "Loot, rewards, and what they read (Ilsabet's log, the letter in the vault)",
       "The tonic menu",
       "Tonight's fights and how hard they are",
       "The cousins in combat: three cousins, two players",
       "Random events",
       "Vox, endings and table tools",
       "If Talia comes instead",
       "After the Lament, and loose ends"
      ]
     }
    ]
   },
   {
    "id": "1-before-you-start",
    "title": "1 · Before you start",
    "blocks": [
     {
      "h": "Where we stopped (Session 6, Tue 12-29)"
     },
     {
      "ul": [
       "They ended in the **Shrine of the Last Light**, right after Mother Sabine read the hymn-book. Oskar Vay was blowing up Antonio's Vox: **Strand's shuttle has just left for the yacht**. They said out loud: next session, the yacht, on Ironjaw's tug.",
       "**Room 14C** is done. Crake's wall (half painted over) said: *\"The drive is here, so is she.\"* · *\"Vault 112. He always says it's empty.\"* · *\"She stopped singing. Then the ship started.\"* · *\"Under an eye that never blinks.\"* The gala photo says *\"Ilsabet's 16th best party of my life\"* on the back; they think Ilsabet, the Navigator in the photo, is \"she\".",
       "**Sabine read the hymn-book as a pilgrim course:** start at the seventh beacon out of the Maw, three jumps from the Emperor's light, **heading 112**. It has no distance, it was split on purpose, they need a Navigator and the other pieces, and she thinks one piece is on the yacht. When she shut the book, the humming stopped and every candle pointed to 112. Garrus linked 112 to the vault and got Heroic Inspiration.",
       "**Sabine's job** (3,000₮, her roof money, to bring her flock home from the Hush) is parked until after the Lament. She said the siege won't change while they're away.",
       "**Marus**, the Amazeon recruiter, is crew now: **Chief Goomba Officer**. He keeps working on Footfall and \"loses\" about one parcel in ten to the party. **Roll his d6 at the start of tonight** (your table). He was told to report to Silvian, swap handguns and collect 20₮.",
       "**Dask is still held** on their ship. The best offer they got at the table was 600₮; Strand's 800₮ is the one Talia knows about."
      ]
     },
     {
      "h": "What they're carrying that matters tonight"
     },
     {
      "ul": [
       "**Garrus:** Crake's gold eye pin (opens the grand airlock), **Crake's gala invitation**, the gala photo, the **Doorway tonic** (the glowing vial that smells of daffodils; they don't know what it is: one Dimension Door, 500 ft, brings a friend), the half-empty violet tonic, the hymn-book. He gave the 14C key back to Nessa (it's off his sheet now).",
       "**Antonio:** the shock net launcher, the forged Rosette, the tar grenade, Brother Snark.",
       "**Polly:** his plastic **bronze Founding Member pin** (opens the servants' door).",
       "**Silvian:** Marus's **needle pistol** (quiet, can poison).",
       "Both players have **Heroic Inspiration**. Garrus has Corruption 3 and Insanity 5; Antonio Insanity 5. Money: Antonio 2,055₮, Garrus 1,711₮.",
       "HP is down (Garrus 47/53, Antonio 46/48, Gaius 72/77). The long rest in section 2 fixes that."
      ]
     },
     {
      "h": "Who's coming (the default for tonight)"
     },
     {
      "table": [
       [
        "Character",
        "Tonight",
        "Who runs them"
       ],
       [
        "Antonio",
        "Coming",
        "Izzi"
       ],
       [
        "Garrus",
        "Coming",
        "Gabe"
       ],
       [
        "**Gaius**",
        "Coming. The family bylaws say at least one cousin on any job over 5,000₮, and this one is worth far more, so all three turn up.",
        "You out of combat. **Izzi in combat** (as last game)."
       ],
       [
        "**Polly** (Paulianus)",
        "Coming. The techie, and the bronze pin.",
        "You out of combat. **Gabe in combat** (as last game)."
       ],
       [
        "**Silvian**",
        "Coming. Flies the tug (section 3).",
        "**You**, in and out of combat, unless one player wants a third token (section 10)."
       ],
       [
        "Talia",
        "**Stays on Footfall.** She takes Dask to Strand's people and sells him for 800₮ while the party is on the yacht.",
        "You (two Voxes, section 12)"
       ],
       [
        "Marus",
        "Stays on Footfall, working.",
        "You"
       ]
      ]
     },
     {
      "p": "**In the app it's already set:** Gaius, Polly and Silvian are all with the party (not On ship), Gaius is run by Antonio's player, Polly by Garrus's player, Silvian by you. Talia and Marus are On ship. With those five ticked in **⚔ Encounter → Who's here** every Lament fight sets itself (section 9). If you'd rather bring Talia, see section 13: the steps don't change."
     },
     {
      "h": "The order the night will probably go"
     },
     {
      "table": [
       [
        "Time",
        "What",
        "Section"
       ],
       [
        "0:00–0:20",
        "The ground stop. Back to the ship: Marus's d6, the long rest, Talia on night watch.",
        "2"
       ],
       [
        "0:20–0:35",
        "First shift at the Claw: Ironjaw, the tug, the gate race against Strand's shuttle",
        "3"
       ],
       [
        "0:35–0:50",
        "Nix's ship, and which door they use (Crake's pin or Polly's pin)",
        "5"
       ],
       [
        "0:50–1:30",
        "The Promenade fight, or the servants' route through the cargo hold. Tonic bar, radio room.",
        "5"
       ],
       [
        "1:30–2:05",
        "Engine room: the Void-Warden and the girl, then pulling the drive (a short rest while they work)",
        "5"
       ],
       [
        "2:05–2:45",
        "Castor's sanctum (boss)",
        "6"
       ],
       [
        "2:45–3:00",
        "The vault, the log, the ride home, ending",
        "7, 12"
       ]
      ]
     },
     {
      "p": "If they rush, the servants' route (Polly's pin) skips the Promenade fight and saves about 30 minutes. If they're slow, the gala is the fight to drop."
     },
     {
      "h": "Mission timers (in the app's Pressure clocks)"
     },
     {
      "p": "Press **Run this tonight** on Session 7 and the clocks below are set for you. Strand's race starts at **2**, because his shuttle had already left when the game ended."
     },
     {
      "table": [
       [
        "Clock",
        "Starts",
        "Tick it when…",
        "What happens"
       ],
       [
        "**Strand's race for the drive**",
        "2/4",
        "They lose the gate race (+1, section 3). Any stop in town before the Claw (+1). Once aboard, every 45 real minutes (+1). **Doesn't tick for the ground stop:** Strand is stuck at the gate too.",
        "**2 (now):** Nix's price is already up 200₮; send \"Strand: have you seen my nephew?\" any time. **3:** Strand's men clamp on at the Promenade lounge airlock (launch the wave \"Strand's men\"). **4:** they head for the engine room for the drive: talk, pay or fight. If the drive is already on the tug, they try to take the tug."
       ],
       [
        "**Castor's alarm**",
        "0/4",
        "They use Crake's pin at the grand airlock (+1). Smash the tonic machine (+1). Each failed roll pulling the drive (+1). Any fight that goes past round 4 (+1).",
        "**2:** Castor talks to them live on every speaker from here on. **3:** no surprise in the sanctum: his revellers are already on their feet. **4:** \"Staff meeting\": in the engine room launch \"Castor sends the help\"; in the sanctum, The Gala Goes On fires in round 1."
       ],
       [
        "Ledger House debt: 40,000₮ (9 months)",
        "0/9",
        "One per month of game time.",
        "Nothing tonight. Saving Junia Quill knocks 1 off."
       ],
       [
        "Footfall Heat",
        "0/6",
        "As before.",
        "Nothing planned tonight."
       ]
      ]
     }
    ]
   },
   {
    "id": "2-opening-the-ground-stop-the-long-rest-",
    "title": "2 · Opening: the ground stop, the long rest, and Talia on night watch",
    "blocks": [
     {
      "read": "**Read aloud:** You come out of the Shrine of the Last Light with the hymn-book still warm in Garrus's pack and the candles behind you still pointing the same way. Out on the Spine, every departure board flips red at once, row by row, with a sound like a hundred tiny guillotines. **GROUND STOP · ALL DEPARTURES HELD UNTIL FIRST SHIFT · REASON: VOID WEATHER.** There's no weather in the void. A recorded voice apologises for any inconvenience to your eternal soul. Antonio's Vox buzzes again. Oskar."
     },
     {
      "p": "Send the Vox **\"S7 · Footfall Traffic Control: ground stop\"** to everyone, then **\"S7 · Oskar: held at the gate\"**."
     },
     {
      "gm": "**Why the long rest is forced, and fair:** the Wardens have shut the outer gates for the night because of the Hush siege (officially \"void weather\"). Strand's shuttle was already in the gate queue and got turned back too, so **Strand's race doesn't tick overnight**. Nobody launches until first shift, eight hours from now. If they try to bribe their way out: Persuasion DC 18 or 500₮ gets them a \"priority slot\" that is the same time as everyone else's."
     },
     {
      "h": "Back aboard their ship (pick what fits, about 15 minutes)"
     },
     {
      "ul": [
       "**Marus reports for duty.** He's in a fresh Amazeon tabard with \"CGO\" hand-written on the name badge, arm in a sling. He swaps the needle pistol for Silvian's old laspistol, collects his 20₮ and asks where the break room is. **Roll his d6 now** (your table). {{\"Quick thing. Corporate wants to know why my route has a ten percent loss rate. I said space weather.\"}}",
       "**Silvian and Dask.** Silvian has spent the whole day guarding Dask and looks it. Dask has talked him into a game of cards and is winning. {{\"He cheats. I respect it. I want him off the ship.\"}}",
       "**The cousins' cut.** Polly brings up the family bylaws: 10% of anything over 5,000₮ to the cousins, split three ways. Players can haggle: Persuasion DC 14 gets it to 5%. Polly wants it in writing. Gaius doesn't care as long as there's food.",
       "**The long rest:** full HP, slots and features back, and Heroic Inspiration as usual. Remind them it's the last one before the boss."
      ]
     },
     {
      "h": "Talia on night watch (the backstory scene)"
     },
     {
      "p": "Talia is on the bridge at second watch, alone, with her rifle \"Mercy\" in pieces on a cloth, cleaning it by feel in the dark. Whoever can't sleep, or whoever takes a watch, finds her there. If nobody goes up, she knocks on Garrus's door at the end of his watch with two mugs of recaf. **This is where her stage 2 comes out: she didn't retire, she deserted.** Only if they ask. Don't push it on them."
     },
     {
      "read": "**Read aloud:** The bridge lights are down to red. Talia doesn't look up from the rifle. {{\"You went to see Sabine.\"}} A long pause while she seats the firing pin. {{\"Did she say anything about me?\"}}"
     },
     {
      "gm": "**How to play it.** Sabine said nothing about her at the table, but Talia doesn't know that. Sabine heard her confession years ago and is one of the few people who knows. Let the players answer first."
     },
     {
      "ul": [
       "**If they say no, or ask why she'd mention her:** she relaxes a little, and that's the opening. Insight DC 12 shows relief, not curiosity. One honest question from them (\"Why would she?\" / \"What would she say?\") is enough.",
       "**If they lie and say yes:** Insight DC 14 on her side. If she catches the lie, she goes cold: {{\"Don't do that. Not about this.\"}} and the scene ends. Try again another night.",
       "**If Antonio flashes or even mentions the Rosette:** she says {{\"Put that away. Not on my bridge,\"}} and the scene is over for tonight."
      ]
     },
     {
      "p": "**What she tells them, in her words** (read as much as they earn):"
     },
     {
      "read": "{{\"You know I was a Sister. Everyone knows that. Lantern's Eye, the Argent Lantern, second company. What I don't say is that I didn't retire.\"}}\n{{\"Fifteen years ago an Inquisitor sent my squad to burn a pilgrim refuge. Mercy's Gate. He said heretics. They were farmers, and a few of them had seen something under the chapel they weren't meant to see. They sang while it burned. I obeyed for most of a night. Then I didn't.\"}}\n{{\"I shot him from the bell tower. He lived. I went back into the fire for one child, I came out with her and this rifle, and I ran. The Order has my name carved on a wall of the fallen. I'm not retired. I'm dead. I'd like to stay that way.\"}}"
     },
     {
      "ul": [
       "**Hold back** the Inquisitor's name (that's stage 3, and it's tied to Antonio's Rosette) and whose handwriting is in the hymn-book (stage 5). If they ask the name: {{\"No. Not yet. Names travel.\"}}",
       "**If they ask about the rifle:** {{\"It came out of the vault under that chapel. Don't ask me what made it. I don't know, and I've stopped wanting to.\"}}",
       "**If they ask about the hymn-book or 112:** her hands stop for a second (Insight DC 13 notices). {{\"Dynasty orders. Don't read it out loud on my bridge.\"}} That's the seed for the letter in the vault (section 7).",
       "**If they ask about the child:** {{\"She'd be about twenty now. I don't know where. That was the point.\"}}",
       "**If they ask why she's telling them:** {{\"Because you're about to go somewhere a lot of people sang before they died. I want you to know what that sounds like from the inside. Don't stop to listen.\"}}",
       "**Her price:** {{\"This stays on this bridge. Not the cousins. Not Marus. Especially not Marus.\"}} If they promise and keep it, she's theirs. If the cousins were listening at the door (Polly would), she knows by morning."
      ]
     },
     {
      "p": "**In the app:** if they hear it, open Talia's NPC card (Story) and switch on stage 2, \"She didn't retire. She deserted\", so the players' version shows up for them. If nobody goes up to the bridge, nothing is lost: at first shift she says {{\"When you're back, I'd like a word. Not over the Vox,\"}} and the scene waits."
     },
     {
      "h": "Dask, in the morning"
     },
     {
      "p": "At first shift Talia has Dask in binders at the ramp: {{\"Strand pays eight hundred. Strand's money spends the same as anyone's, and while his people are counting it, they're not flying.\"}} If the players object, stop and let them decide: keeping Dask means someone stays to guard him (section 13 has that version). Otherwise she walks him off toward the Strand counting-house, and the party heads for the Claw. Mid-session, send **\"S7 · Talia: sold\"** (section 12). The 800₮ is waiting at the ship when they get back."
     }
    ]
   },
   {
    "id": "3-first-shift-the-claw-the-tug-and-the-r",
    "title": "3 · First shift: the Claw, the tug, and the race out",
    "blocks": [
     {
      "p": "Map: **\"The Claw docks & Ironjaw's office\"**. Send the Vox **\"S7 Claw · Ironjaw: no pilot\"** as they arrive (it still works)."
     },
     {
      "h": "Ironjaw's tug, and why Silvian flies it"
     },
     {
      "p": "Ironjaw is in her crane cabin, watching the dark yacht through a scope. The tug is fuelled at the end of the berth: a stubby brass thing with one big clamp arm, called **Old Biddy**."
     },
     {
      "ul": [
       "She **won't send a pilot**: {{\"Every pilot I've sent near that thing comes back humming. Tug's yours. Bring her back with the drive on the clamp or don't bring her back.\"}}",
       "**Silvian flies.** He's a void smuggler; this is his trade, and after a day guarding Dask he's desperate to do something. {{\"Family rate. I'm charging you for fuel.\"}} Send **\"S7 Claw · Silvian: family rate\"**.",
       "Polly is polishing his bronze pin and telling Ironjaw he's a Founding Member. Gaius has brought a crate of corpse-starch bars \"for the trip\". The tug has four seats and a jump seat. Gaius takes the jump seat and most of the cabin.",
       "**At the yacht, Silvian clamps the tug to whichever door they pick** (section 5) and comes aboard with everyone. The tug waits, locked. Nobody minds it unless Strand's race hits 4.",
       "Flying their own broken corvette over instead: Piloting DC 12, or the drive coughs (+300₮ to the repair bill)."
      ]
     },
     {
      "h": "The gate race"
     },
     {
      "p": "At first shift every held ship launches at once. Strand's shuttle is two berths down: cream and gold, all fins. Its pilot gives them a little salute through the canopy."
     },
     {
      "read": "**Read aloud:** The gate lights go from red to amber to green, and forty ships that have been waiting all night try to fit through one hole at the same time. Old Biddy shudders like a fridge. To your left, Strand's shuttle slides out of its berth as smooth as a knife into butter. On the open channel a bored voice says: {{\"Morning, scrap-tug. Race you.\"}}"
     },
     {
      "ul": [
       "**Silvian rolls Dexterity (piloting) against DC 14.** One player can help (gives advantage) by navigating, shooting a drone out of the way, or Garrus walking out on the hull in his mag boots to shove off a cargo pod (Athletics DC 12 first).",
       "**Win:** they're first to the yacht, cut across Strand's bow, and his pilot says something unprintable. Strand's race stays at 2.",
       "**Lose:** {{\"On your left.\"}} Strand's shuttle docks first. **Strand's race +1 (to 3)**: his men are already aboard and will be at the Promenade lounge when the party gets there.",
       "Antonio's badge on the open channel: Deception DC 15 makes Strand's pilot hold back \"for the Inquisition\": an automatic win, but Strand hears about it and his nephew favour is off the table."
      ]
     },
     {
      "p": "Then roll **once on \"On the tug out\"** (section 11). If it comes up 4 (\"Overtaken\"), they lost the race."
     }
    ]
   },
   {
    "id": "4-the-saint-ossian-s-lament-what-it-is",
    "title": "4 · The Saint Ossian's Lament: what it is",
    "blocks": [
     {
      "h": "The short version"
     },
     {
      "p": "It's BioShock's Rapture on a space yacht. **Patriarch Castor Vey** is our Andrew Ryan: a 200-year-old billionaire who got sick of taxes, priests and the Emperor, so he turned his family's luxury yacht into a floating private nation for the ultra-rich. No taxes, no church, no government, only \"merit\", and he decided what merit was. The richest people in the region paid **50,000₮ each** to move aboard."
     },
     {
      "p": "Then he sold them **Clarity**: a glowing violet tonic that gives you powers (it's our plasmids). It's made from the blood of his own granddaughter, **Ilsabet**, the ship's Navigator. (A Navigator is a rare mutant ship-pilot with a third eye in the forehead that can see through the Warp. Their blood is priceless.) The guests drank and drank. It drove them mad. The party never stopped."
     },
     {
      "p": "**And Castor is still aboard, alive,** watching through floating camera-skulls and talking to the party over the ship's speakers the whole way in, like Ryan does."
     },
     {
      "h": "The truth (GM only)"
     },
     {
      "ul": [
       "**Ilsabet is dead, and Castor killed her.** A messenger from the Lord-Captain (Oriel, the campaign's villain behind the singing cult) offered Castor \"a market that never ends\" if the yacht flew toward the singing in deep space. Ilsabet, the only one who could steer, refused. Castor cut her throat himself. Without a pilot the yacht drifted out of the Maw and ended up at Footfall.",
       "Her log book is in her lap. It proves the Ashgrave family's own pilot was murdered last year too, and it holds the **next clue to the star map** the party is piecing together.",
       "The guests who drank the most are **Third-Eye Prodigies** (a third eye forced its way open). The rest are **Gilded Revellers**, still in their party masks, still at the party.",
       "**Little Sisters → Vial-Cherubs.** When one granddaughter couldn't bleed enough, Castor bought orphan children out of the bank's debtor cages and wired them up to drain leftover tonic out of the guests, dead or alive.",
       "**Big Daddies → Void-Wardens.** Each child is guarded by a **Void-Warden**: one of the yacht's old hull-repair divers, sealed into his brass diving suit forever. It only cares about its child.",
       "**Crowmother Nix**, a scavenger captain, was paid by Strand to strip the yacht first. Two of her crew died in the tonic bar. Two are hiding in the cargo hold. She's on her own ship outside, too scared to go in.",
       "**Ironjaw's son:** the ship's radio log holds a 20-year-old distress call from a scout ship, the *Hesper's Due*, signed by **Lt. Cael Mabrenn**. That's her son."
      ]
     },
     {
      "h": "What it looks and sounds like"
     },
     {
      "ul": [
       "**Looks:** Art deco in gold and black marble. Frost on everything. Every saint statue has been chiselled off and replaced with a statue of Castor, chin up, pointing at the future. Champagne glasses frozen to the tables.",
       "**Banners everywhere:NO TITHE · NO PRIEST · NO THRONE.** · **A FOUNDER CHOOSES. A SERVITOR OBEYS.** · **WHAT YOU EARN, YOU KEEP.**",
       "**Sounds:** a big-band record looping somewhere. Polite laughter from empty rooms. A deep groan through the hull like a whale: that's a Void-Warden walking. A little girl humming.",
       "**Money:** loose **Thrones** everywhere. The rich dropped them like litter. Each room has **1d6 × 10₮** on the floor if anyone bothers to pick it up. Let them.",
       "**Brochures** on every table: {{\"FOUNDING MEMBERSHIP: 50,000₮. Leave the Imperium behind. Oxygen not included.\"}}",
       "**Castor's recordings**: brass plaques with his face on them play his old speeches when touched (below). Separately, the live Castor cuts in over the speakers; those are loaded as Vox."
      ]
     },
     {
      "h": "Castor's voice (play him as Andrew Ryan)"
     },
     {
      "p": "Smooth, proud, completely sure he's the hero. He never shouts until phase 2 of the boss fight. Lines to steal:"
     },
     {
      "ul": [
       "{{\"Is a Navigator not entitled to the sight of his own eye? No, says the Ecclesiarchy, it belongs to God. No, says the Throne, it belongs to the Imperium.\"}}",
       "{{\"I chose something different. I chose the free vessel.\"}}",
       "{{\"A Founder chooses. A servitor obeys.\"}} (He says this every time someone does what he asks.)",
       "His tic: he asks for everything with {{\"if you'd be so good.\"}} If anyone points out that they did what he asked, he smiles."
      ]
     },
     {
      "h": "The five recordings (brass plaques, one per area)"
     },
     {
      "ol": [
       "**Airlock:** {{\"Welcome, Founder. You've left behind the tax man, the priest and the Throne itself. Aboard the free vessel, what you see, you own. And you, my friend, are going to see so much.\"}}",
       "**Promenade:** {{\"They asked me, 'Castor, who'll scrub the toilets on a ship full of geniuses?' I said the market will provide. It did. Servitors. Very affordable ones.\"}}",
       "**Tonic bar:** {{\"One sip of Clarity and you see as a Navigator sees. A little nosebleed is the price of vision. Side effects may include humming.\"}}",
       "**Engine room:** {{\"Some call our little helpers 'children'. I call them the youngest entrepreneurs in the galaxy. Every one of them is paying off a debt. That's freedom.\"}}",
       "**Outside the sanctum:** {{\"Ilsabet refuses to steer for the voice. Ungrateful. Everything she has, I gave her. Everything I have... well. She gave me that.\"}}"
      ]
     }
    ]
   },
   {
    "id": "5-the-lament-room-by-room",
    "title": "5 · The Lament: room by room",
    "blocks": [
     {
      "p": "**Maps** (🗺 Maps, search \"Lament\"; leave \"Place the map's planned enemies\" ticked):"
     },
     {
      "ul": [
       "**\"The Saint Ossian's Lament (derelict yacht)\"**: the whole ship. Use it for Nix's ship, the airlock, the radio room and the cargo hold.",
       "**\"Lament: the Founder's Promenade and tonic bar\"**: the gala fight, and Strand's men if they come.",
       "**\"Lament: the engine room (the drive)\"**: the Void-Warden, the girl and the drive.",
       "**\"Lament: the Founder's sanctum (boss)\"**: Castor."
      ]
     },
     {
      "read": "**Read aloud:** The *Saint Ossian's Lament* hangs at the edge of the station's lights like a ballroom someone threw into space. A long hull of gold and black glass, sunburst fins, and on the prow, where a saint used to be, a smug old man carved in brass, pointing at the stars. Every window is dark except the dome on top, where a violet light pulses slowly, like breathing. As Silvian brings the tug in, every speaker on your suits crackles, and a warm, very pleased old voice says: *\"Welcome, Founder.\"* Clamped to the yacht's side is a scavenger ship with its lights off, and clamped to that, swinging gently, a little brass ball with portholes and a hand-painted sign: WRECK TOURS · NIX'S HAUNTED EXPERIENCE · NO REFUNDS."
     },
     {
      "h": "Room 1 · Nix's ship (talk, pay or fight)"
     },
     {
      "p": "**Crowmother Nix** calls them on the Vox: {{\"Morning, sweethearts. Salvage law is whoever's still breathing. Problem is, the old man in there is still breathing. Not sure he should be.\"}}"
     },
     {
      "p": "She wants to get paid and get away from this ship. She'll tell them for free that her crew went quiet after the singing started, and that \"the rich man\" is paying her."
     },
     {
      "table": [
       [
        "They…",
        "Roll",
        "What happens"
       ],
       [
        "Pay her off",
        "None",
        "400₮ (600₮ if Strand's race is at 2 or more). She takes it and leaves, and hands over the deck plans: advantage on the first search roll aboard, and they learn both doors (same as clue 1 from Crake's wall)."
       ],
       [
        "Talk her into it",
        "Persuasion DC 15",
        "Same as paying, for free. On a fail she wants 600₮."
       ],
       [
        "Antonio flashes the fake Inquisitor badge",
        "Deception DC 13, with advantage",
        "**Success:** she panics, gives them the deck plans for free, AND hands over **Strand's work order** (Strand paid her 2,000₮ to strip the drive). Show it to Ironjaw: she fines Strand and gives them a 500₮ finder's fee. Show it to Strand: he pays 1,000₮ to get it back and Strand's race freezes. **Fail:** {{\"Nice wallet, grandpa.\"}} Her price goes up 200₮."
       ],
       [
        "Insult her or attack",
        "Fight",
        "**Crowmother Nix** and **4 Rustcrow Scavenger** fight from her ship. Nix gives up at half HP and offers the deck plans to stop."
       ]
      ]
     },
     {
      "p": "Whatever they choose, she warns them: {{\"The big brass ones won't touch you if you don't touch the little girls. Whatever you do.\"}}"
     },
     {
      "p": "**The tour pod:** {{\"It's a premium experience. They signed a waiver. It mentions death thirty-seven times. I counted.\"}} Four rich tourists paid 2,000₮ each to go in nine hours ago. Three are alive and barricaded in the radio room (room 5): **Percival Strand** (the Factor's nephew, who brought Crake's gold keycard and got them in through the Founder's door), **Junia Quill** (a banker's niece) and **Tobble Wrent**, who narrates everything into a recorder for his followers. The fourth tourist is dead in the tonic bar, smiling."
     },
     {
      "h": "Room 2 · Which door? (the pins)"
     },
     {
      "p": "The yacht has two docking doors, and each has a brass pin-reader shaped like an eye. Silvian can clamp the tug to either one."
     },
     {
      "table": [
       [
        "Door",
        "Opens for",
        "Where it leads"
       ],
       [
        "**The grand airlock**",
        "Crake's gold eye pin (Garrus has it)",
        "The reader chimes: {{\"Welcome home, Founder Crake.\"}} Then Castor's voice, live, puzzled: {{\"Aurelian? ...No. You're not Aurelian.\"}} (Castor's alarm +1.) They come in through the **Promenade**: the gala fight, the tonic bar, the radio room, then the engine room."
       ],
       [
        "**The servants' door**",
        "Polly's plastic pin",
        "The reader thinks for a long time. {{\"Welcome, Founding Member number forty-eight thousand, one hundred and thirteen. Bronze tier. Please use the servants' entrance. Do not make eye contact with Founders.\"}} Polly is delighted. They come in through the **cargo hold**, right next to the **engine room**. They skip the Promenade unless they go looking."
       ],
       [
        "Nix's boarding tube",
        "Nobody (it's cut in)",
        "Into the Promenade, same as the grand airlock but without the alarm tick."
       ]
      ]
     },
     {
      "p": "Frost on the walls. Big-band music ahead. Antonio hears three notes underneath it. Recording 1 plays at whichever door they use. A camera-skull with a gold sunburst floats down to look at them and Castor speaks live for the first time (Vox \"Castor live 1\"). If Polly is seen: Vox **\"S7 Lament · Castor: a bronze member\"**."
     },
     {
      "h": "Room 3 · The Founder's Promenade (fight)"
     },
     {
      "p": "A long gold hall, two storeys high, with galleries 20 ft up behind brass railings. Toppled brass statues of Castor, frozen champagne, Thrones on the floor, masked party guests slumped in deck chairs."
     },
     {
      "ul": [
       "**Four of the guests are alive:4 Gilded Reveller**, hidden on the map, pretending to be corpses, and a **Third-Eye Prodigy** behind the tonic bar counter. Perception DC 13 spots one breathing. Launch **\"The gala wakes up\"** halfway down the hall: {{\"Are you new money? You smell like new money.\"}}",
       "Round 2, launch **\"Guests on the galleries\"**: 3 more revellers lean over the railings with gold derringers.",
       "They fight with broken champagne glasses and tiny gold pistols, and teleport short distances when hurt.",
       "**Trick:** anyone who shouts one of the banner slogans at a reveller (Deception DC 12) makes it stop and applaud for a round. Crake's invitation turns one reveller into an escort.",
       "Recording 2 is on the wall. After the fight, Castor live 2 plays."
      ]
     },
     {
      "h": "Room 4 · The mirror salon and tonic bar (shop)"
     },
     {
      "p": "Velvet couches. Two dead scavengers and a dead tourist sit facing a long mirror, smiling. Recording 3 is behind the bar."
     },
     {
      "ul": [
       "**The Clarity vending machine still works**, and it takes Thrones. In the app: Shops → **\"The Clarity Bar (vending shrine)\"**. Nine tonics (section 8). With each sale it says, in Castor's voice: {{\"An excellent investment.\"}}",
       "Smashing it open instead: Athletics DC 15. They get 1d4 random tonics, and it's loud (Castor's alarm +1).",
       "The Prodigy at the counter is Castor's grandson, **Corvin Vey**. He wears a gold Founder's pin."
      ]
     },
     {
      "h": "Room 5 · The radio room"
     },
     {
      "p": "The three tourists are barricaded in here; Tobble is narrating ({{\"Day one, hour nine. The rich kid has started crying again.\"}}). **Percival** has Crake's gold keycard in his pocket. He'll trade it for an escort out, and Strand will owe them. The ship's radio log holds Ironjaw's son's last message: automatic if they search and mention her son, otherwise Investigation DC 12 (text in section 8)."
     },
     {
      "h": "Room 6 · The cargo hold (the servants' door)"
     },
     {
      "p": "**2 Rustcrow Scavenger** are behind a wall of crates, and they shoot at anything that moves. Talk them down: Persuasion DC 12. They surrender easily and just want to go home (Silvian can fly them back to Nix's ship for 50₮ each). There's a case of real yacht wine (200₮). If they came in through the servants' door, the engine room is through the next hatch."
     },
     {
      "h": "Room 7 · The engine room: the Void-Warden and the little girl"
     },
     {
      "p": "**Map:** \"Lament: the engine room (the drive)\". The drive core sits in the middle, ringed by hot plasma vents. Catwalks 10 ft up along both long walls. The coolant shut-off valve is on the east wall."
     },
     {
      "read": "**Read aloud:** Something groans through the deck plates, low and long, like a ship about to break. Then you see it: eight feet of riveted brass diving suit, three glowing amber portholes for a face, a huge drill where its right hand should be. It isn't looking at you. It's watching a little girl in a stained party dress who is kneeling beside a dead man with a long brass needle, humming, drawing violet light out of him into the glass tank on her back. She looks up. {{\"Mister Warden, look. More sleepy guests.\"}}"
     },
     {
      "p": "On the map: **1 Void-Warden** (the Big Daddy) and **1 Vial-Cherub** (the Little Sister), in the coolant bay. Recording 4 is on the wall. Castor live 3 plays when they arrive."
     },
     {
      "ul": [
       "**The Warden ignores them** unless they get in its way, threaten the girl, or attack it. They can sneak past (Stealth DC 12) or simply walk past slowly. The drive core is in the middle of the room; the girl is in the coolant bay. They can work on the drive without touching her.",
       "**The moment the girl is hurt or grabbed**, the Warden goes berserk: it charges, drills, and fights to the death. It's the toughest normal enemy on the ship. Let them see that before they decide.",
       "**Keep it from wiping them:** it only cares about the girl. If everyone backs off more than 30 feet from her, it stops after a round and goes back to her side."
      ]
     },
     {
      "gm": "**The choice (once the Warden is down, or she's alone): rescue or harvest.**"
     },
     {
      "ul": [
       "**Rescue her:** calm her with Persuasion or Medicine DC 13, or Garrus uses Healing Hands on her (automatic) and the violet drains out of her eyes. She falls asleep and wakes up as a normal, terrified eight-year-old called **Pim**. If the Warden is still alive, it kneels beside her and stays there, harmless. Ironjaw takes her in. Rewards: **Heroic Inspiration for everyone in the room**, and next session Pim brings them a present she found aboard: one random Clarity tonic. The bank also sends a letter saying Pim is their property and the party owes 300₮ for her.",
       "**Harvest her:** drain her tank into **two Vials of Pure Clarity** (section 7). Pim doesn't wake up. Everyone in the room saw it happen, the cousins included: Polly won't look at whoever did it until the next long rest, Gaius goes quiet (he has a photo of his mum in his pocket), and Talia hears about it."
      ]
     },
     {
      "h": "Stripping the drive (~1 hour in the game)"
     },
     {
      "p": "They need **3 successes before 2 failures**, using any mix of:"
     },
     {
      "ul": [
       "**Athletics DC 13:** haul the heavy core out.",
       "**Tinker's tools or Intelligence DC 14:** disconnect it safely.",
       "**Investigation DC 12:** find the coolant shut-off (on the east wall, in the coolant bay, next to the girl).",
       "**Each cousin can help once** (gives advantage). **Polly is the techie:** Tinker's tools +4 with advantage on fixing, hacking or sabotaging machines, so he's the one to roll the DC 14 disconnect. His \"I told you it was listening\" can also open or seal the coolant bay door.",
       "**A breather:** the job takes an hour. Anyone who isn't rolling can take a **short rest** while the others work. Say it out loud. It's the party's chance to heal before the boss."
      ]
     },
     {
      "p": "**Success:** the drive comes out clean and Silvian walks it onto the tug's clamp. **Two failures:** it comes out damaged; repairs are still free, but their ship flies at half speed until a 500₮ fix. **Each failure is loud: Castor's alarm +1.**"
     },
     {
      "p": "While they work, Castor talks: {{\"Careful with that. It's worth more than all five of you. I've seen your accounts.\"}}"
     },
     {
      "h": "Strand's men (Strand's race at 3)"
     },
     {
      "p": "A sleek shuttle clamps onto the Promenade lounge. Launch **\"Strand's men\"** on the Promenade map: **4 House Trooper** in cream and gold. Strand on the Vox: {{\"Gentlemen. I have a permit that says this is mine. Shall we not be tiresome about it?\"}}"
     },
     {
      "ul": [
       "Ironjaw's Salvage Writ beats Strand's permit, on paper. Persuasion or Intimidation DC 14 makes the troopers wait for orders. The fake badge works on the troopers, but not on Strand.",
       "If they have Percival, Strand withdraws through gritted teeth: {{\"Do give my nephew back. I'll... consider us even.\"}}",
       "If they showed him his own work order, he leaves without a fight.",
       "If it comes to a fight, the troopers retreat to their shuttle at half strength. Castor watches on his skulls and claps: {{\"Competition! Marvellous!\"}}"
      ]
     }
    ]
   },
   {
    "id": "6-boss-fight-castor-vey-the-founder",
    "title": "6 · Boss fight: Castor Vey, the Founder",
    "blocks": [
     {
      "p": "**Map:** \"Lament: the Founder's sanctum (boss)\". Castor live 4 plays at the sanctum door ({{\"Come up, gentlemen. I've poured five glasses.\"}}), followed by recording 5."
     },
     {
      "read": "**Read aloud:** The sanctum is round, under a dome of black glass, and it's the only warm room on the ship. Gold everywhere. Racks of glowing violet bottles. Brass pipes run down from the dome into huge glass vats of tonic along the walls. On the pilot's throne sits a young woman with a cloth tied over her forehead and her throat cut. On the balcony above her, a tall, handsome old man in a gold smoking jacket is pouring amasec into five glasses. He looks at Polly's pin and smiles very kindly. {{\"Gentlemen. Sit. You've done very well, and I respect that. So let's talk like adults. Let's talk like businessmen.\"}}"
     },
     {
      "h": "Before the fight: his offer"
     },
     {
      "p": "He offers them Founding Membership, 50,000₮ each (he doesn't have it), the drive as a gift, and a share of \"the market that never ends\", if they fly the yacht toward the singing for him."
     },
     {
      "ul": [
       "Antonio reading his mind, or Insight DC 14: he means every word, and he has already decided to kill them afterward.",
       "He tries to split the cousins off: {{\"Paulianus. A Founding Member. Bronze, yes, but bronze is where gold starts. Why are you carrying their bags?\"}} He tries Gaius too: {{\"And you, big fellow. Muscle is a commodity. Commodities get replaced.\"}} If they somehow agree to his deal, the cousins draw on him themselves: {{\"Family don't sell family, old man.\"}}",
       "If they ask about Ilsabet, he admits it proudly: {{\"She was a shareholder who refused to vote. I simply... bought her out.\"}}"
      ]
     },
     {
      "h": "How hard it is tonight (five of them)"
     },
     {
      "p": "The cousins are level 6, on par with Antonio and Garrus. The app picks Castor's step from whoever is ticked in **⚔ Encounter → Who's here**:"
     },
     {
      "table": [
       [
        "Who's there",
        "Step",
        "Castor",
        "Helpers"
       ],
       [
        "**Tonight's five:** Antonio, Garrus, Gaius, Polly, Silvian",
        "As written",
        "165 HP, 3 legendary actions, Gaze 6d8 DC 17, Address DC 16",
        "2 Gilded Reveller + Third-Eye Prodigy; the Gala Goes On twice (2 more Revellers each time); the Void-Warden wave is there if they're cruising"
       ],
       [
        "Talia comes too (six), or instead of a cousin (five)",
        "As written",
        "Same",
        "Same"
       ],
       [
        "Only four (someone's down or went back to the tug)",
        "Reduced",
        "140 HP, 3 legendary actions, same DCs",
        "Same helpers"
       ]
      ]
     },
     {
      "ul": [
       "This is the boss as designed, so it should be hard. HP to protect: Antonio 48, Garrus 53, Polly 52, **Silvian 39**, Gaius 77 (rages, \"Get behind me\").",
       "Expect about 25–35 a round from him and his guests. The danger is the Gaze: a 30-foot cone, so if they bunch up it can hit everyone. Have Castor say {{\"Do stand together, it's so much more efficient,\"}} before the first one. That's their hint to spread out.",
       "Cousin tricks that matter here: Polly's **\"The Box\"** sentry gun gives Castor another target; Silvian's **\"Off the books\"** (invisible) gets him up to the balcony; Gaius's **\"Human wrecking ball\"** throws a Reveller (or Silvian) 20 ft; Gaius's **\"Get behind me\"** soaks a hit meant for Silvian.",
       "If someone is about to die, press **Easier +** mid-fight (Reduced 140 HP, then Light 115 HP with 2 legendary actions); damage already taken is kept. Too easy: launch the Void-Warden wave."
      ]
     },
     {
      "h": "Phase 1: the gentleman (until he's at half HP)"
     },
     {
      "ul": [
       "He stays up on the **balcony** (20 ft up, behind a railing) and fights with his cane and a gold laspistol.",
       "**His shield halves all damage from guns**, so somebody has to get up there: take the stairs, climb (Athletics DC 12), or Misty Step. (Polly's shotgun and Silvian's pistols are halved too. Silvian is the climber.)",
       "Every turn he uses a bonus action to talk someone down (disadvantage on their next attack against him): {{\"Think of the margins, son.\"}}",
       "His **legendary actions** (3 per round tonight): hit back with the cane; order the reveller to move and attack (\"Staff meeting\"); or, for both, a short speech that deals psychic damage to everyone near him and stops them using reactions (Founder's Address)."
      ]
     },
     {
      "h": "Phase 2: the third eye (when he drops to half HP)"
     },
     {
      "ul": [
       "Launch the wave **\"The third eye opens\"**: he drinks the last bottle of Ilsabet's blood (heals 2d10, the app does it), rips the cloth off his forehead, and his own third eye opens. His gun shield shorts out.",
       "New attack: **Navigator's Gaze**, a 30-foot cone (Wisdom save). Anyone who fails by 5 or more is stunned for a turn.",
       "He teleports up to 30 feet every turn.",
       "{{\"Do you know what I SEE? I see the price of you. It isn't much.\"}}",
       "Antonio hears the cult's voice under the singing as the eye opens: {{\"Welcome, guests. We kept your room.\"}} (The same words as Mr. Spotless.) Wisdom save DC 12 or 1 Insanity.",
       "The eye looks at Garrus a heartbeat longer than anyone else. {{\"Oh. Interesting.\"}} Don't explain it."
      ]
     },
     {
      "h": "Room tricks (lair actions, once per round on initiative 20)"
     },
     {
      "ul": [
       "**Tonic mist:** the pipes spray violet mist on a 20-foot square. Con save DC 14 or poisoned for a turn, and they hear the singing.",
       "**Lights out:** the room goes dark until the next round. Castor can still see. (Polly's Gloom Stalker darkvision ignores this: give him the spotlight.)",
       "**The party goes on:** a Gilded Reveller rises from the corpses at the edge of the room (once tonight)."
      ]
     },
     {
      "h": "Things the players can use"
     },
     {
      "ul": [
       "**The tonic vats** (the hazard squares along the walls) can be shot. Each bursts in a 10-foot radius: Con save DC 13 or 2d6 poison and poisoned. If Castor is next to one when it bursts, his gun shield shuts off early.",
       "**The vault** behind his desk. The dial runs 0 to 360 like a compass. **1-1-2** opens it: Crake's wall said \"Vault 112\", Sabine said heading 112, and Garrus already put those two together at the table. Let them feel clever.",
       "**The throne** holds Ilsabet's body and her log book."
      ]
     },
     {
      "h": "Ending it"
     },
     {
      "ul": [
       "At 20 HP he begs and offers everything: the vault code, his gold pin, his cane. He swears the vault is unguarded. It isn't: 2 Gilded Reveller are inside. (Crake's wall said \"He always says it's empty\", so they already know he's lying.)",
       "Killing him in the middle of his last speech is very satisfying. Let them.",
       "If they take him alive to Ironjaw, she hangs him from a dock crane by morning, and the bank sells tickets."
      ]
     }
    ]
   },
   {
    "id": "7-loot-and-rewards",
    "title": "7 · Loot and rewards",
    "blocks": [
     {
      "h": "Weapons and items (all in the app)"
     },
     {
      "p": "Give them from the GM screen (**Give items**, search the name). Each one has full rules on its Codex card."
     },
     {
      "table": [
       [
        "Item (search this name)",
        "From",
        "What it does (short)",
        "Sells for"
       ],
       [
        "**The Founder's Cane** (very rare power weapon)",
        "Castor",
        "+2 to hit and damage, 1d8 bludgeoning, ignores armour resistance, stops reactions. Once per short rest, when someone next to you misses you, strike back for an extra 2d6 lightning.",
        "16,000"
       ],
       [
        "**Founder's gilded laspistol** (very rare pistol)",
        "Castor",
        "+2 to hit and damage, 2d6, +2 more to hit if you didn't move. Once per long rest, a hit can charm the target for a turn.",
        "15,000"
       ],
       [
        "**Castor's gold Founder's pin**",
        "Castor",
        "Opens any Vey family door. Once per long rest, advantage on Persuasion or Deception with a rich person.",
        "800"
       ],
       [
        "**Void-Warden breaching auger** (rare two-handed)",
        "Void-Warden",
        "2d6 piercing drill. A hit can grab the target and keep drilling it (1d6 each turn).",
        "6,000"
       ],
       [
        "**Hull-rivet gun** (rare)",
        "Void-Warden",
        "2d6 piercing, 60 ft. Slows the target; next to a wall, it nails them to it.",
        "5,500"
       ],
       [
        "**Vial-Cherub syringe-staff**",
        "Vial-Cherub",
        "1d6 reach weapon that can poison.",
        "900"
       ],
       [
        "**Gala derringer**",
        "Any reveller",
        "A tiny hidden two-shot pistol.",
        "500"
       ],
       [
        "**Clarity tonics**",
        "Vending machine, or 1–2 on a Prodigy",
        "One-use spells (section 8)",
        "750 / 1,250"
       ],
       [
        "**Vial of Pure Clarity** ×2 (Legendary)",
        "Harvesting the girl",
        "Random permanent gift (below)",
        "Unknown"
       ]
      ]
     },
     {
      "h": "The Vial of Pure Clarity (two in the world)"
     },
     {
      "p": "Give the vials from the GM screen (**Give items**, \"Vial of Pure Clarity\"). Nobody knows what one is worth: no shop stocks it, and any buyer's offer is a guess. The vial sits in the **Stims** tab of the sheet. When a player presses **Use**, the app rolls a d20 for a permanent gift. A gift they already have (darkvision from their species, a skill they're trained in, poison resistance) is rerolled automatically, so no vial is wasted."
     },
     {
      "ul": [
       "Both of you get a toast with the result. On your GM screen a purple card appears bottom-left. **🎲 Reroll** it, pick a different gift from the list, or **✓ Confirm** it.",
       "Confirming writes it onto their sheet. Ability scores, speed, max HP, saves and skills change for real, and every gift is added to their features text. Then a full-screen reveal plays on their screen, with a sound."
      ]
     },
     {
      "table": [
       [
        "d20",
        "Gift",
        "What it does"
       ],
       [
        "1",
        "**Warp-Quick**",
        "+3 to your initiative rolls. You move a heartbeat before anyone else."
       ],
       [
        "2",
        "**Iron Gut**",
        "Resistance to poison damage, and advantage on saving throws against being Poisoned."
       ],
       [
        "3",
        "**Shadow of the Gala**",
        "Proficiency in Stealth."
       ],
       [
        "4",
        "**Not Today**",
        "Once per long rest, when you drop to 0 HP but aren't killed outright, you drop to 1 HP instead."
       ],
       [
        "5",
        "**Navigator's Gift**",
        "They choose any level 3 power on their Spells tab (a dropdown appears there). They can cast it once per long rest without a slot, and it never risks Perils of the Warp."
       ],
       [
        "6",
        "**Violet Sight**",
        "Darkvision 60 ft. Your pupils glow faint violet in the dark."
       ],
       [
        "7",
        "**Warp-Sight**",
        "Blindsight 10 ft: you perceive anything within 10 ft, invisible or not, even blind."
       ],
       [
        "8",
        "**Navigator's Glimpse**",
        "Once per long rest, as a bonus action, you gain truesight 60 ft for 1 minute."
       ],
       [
        "9",
        "**Fleet of Foot**",
        "Your walking speed increases by 5 ft."
       ],
       [
        "10",
        "**Tonic-Hardened**",
        "Your max HP increases by your level, and by 1 more every level you gain."
       ],
       [
        "11",
        "**Iron Mind**",
        "Proficiency in one saving throw you lacked."
       ],
       [
        "12",
        "**Clarity of Sight**",
        "Proficiency in Perception."
       ],
       [
        "13",
        "**Read the Room**",
        "Proficiency in Insight. You see the price of people."
       ],
       [
        "14",
        "**Psychic Callus**",
        "Resistance to psychic damage."
       ],
       [
        "15",
        "**Unshaken**",
        "Advantage on saving throws against being Frightened."
       ],
       [
        "16",
        "**Whisper-Link**",
        "Telepathy 30 ft: you can speak mind to mind with any creature that knows a language."
       ],
       [
        "17",
        "**Warp Step**",
        "Once per long rest you can cast Misty Step without a slot or components."
       ],
       [
        "18",
        "**Foresight Flinch**",
        "Once per long rest, when you fail a saving throw, you can reroll it and must use the new roll."
       ],
       [
        "19",
        "**Ever-Awake**",
        "You can't be surprised while you're conscious."
       ],
       [
        "20",
        "**The Market Provides**",
        "+2 to one of their six ability scores (Str, Dex, Con, Int, Wis or Cha), picked at random among those under 19, max 20. You can switch it to another ability on your GM card before confirming. The jackpot."
       ]
      ]
     },
     {
      "p": "No price beyond Pim. Their eyes catch the light violet for a moment when the gift lands."
     },
     {
      "h": "Other rewards"
     },
     {
      "ul": [
       "**Free repairs** for their ship (Ironjaw's crew fits the drive in 3 days) and **a free month of docking**.",
       "Loose Thrones from the rooms (1d6 × 10 per room), the vault (4,000₮ and the letter below), throne fittings (600₮ to Granny Ferris), a case of real wine (200₮), and Ilsabet's ring (her family seal: a clue first, money second).",
       "**The star-map clue** from Ilsabet's log, and Ironjaw's son's coordinates (she'll want to go there someday).",
       "**Ironjaw's friendship:** from now on she warns them whenever someone asks about their ship.",
       "**The tourists:** saving Junia Quill knocks 1 off their bank debt clock. Saving Percival means Strand owes them a favour. Tobble's recording makes them famous for a day (advantage on one Persuasion roll on Footfall). Kettle, the tour pod's pilot, will sell them the pod for 300₮."
      ]
     },
     {
      "h": "What they read (read these out)"
     },
     {
      "p": "**Ilsabet's log** (in her lap; it's in pilot's code: Investigation DC 14, or Silvian helps, since he reads pilot's charts):"
     },
     {
      "read": "\"Day 311. The Lord-Captain's man came aboard at Port Wander with a letter in the old handwriting. He asked for the Ashgrave route. I told him the Ashgrave pilot took that route to his grave. He smiled and said, 'Yes. He did.'\"\n\"Day 318. Something is singing past the Maw. Grandfather says the guests love it. My eye won't close. The verse in the letter is only half a course: seventh light, three to the dark, bearing one hundred and twelve. It never says how far. I worked it out tonight with my eye open. Four jumps on the bearing, to a star that doesn't twinkle. An eye that never blinks. Past that, the verse says nothing. Someone split this course on purpose.\"\n\"Day 320. The Lord-Captain's man has promised Grandfather a market that never ends. He wants me to steer for the singing star. I won't. If you're reading this, I didn't.\""
     },
     {
      "p": "**What this adds to the star map:** Sabine gave them where to start (the seventh beacon out of the Maw, three jumps from the Emperor's light) and the heading (112), but no distance. Ilsabet gives the **distance of the first leg: four jumps on 112**, and where it ends: **the eye that never blinks**, a dead star. Past that the route is in other hands (the next piece is on the wall in the Hush). They still need a Navigator to fly it, and theirs is dead on this throne. When Garrus touches the log he feels the same faint pull from the Warp he felt from the hymn-book. (The \"four jumps\" and the dead star are Claude's details, not settled canon. Change the number freely.)"
     },
     {
      "p": "**The letter in the vault** (Vox \"S7 Lament · the letter in the vault\" is the handout). Thick cream paper, folded small, in the same slanted hand as the notes in the margins of Deacon Morrow's hymn-book:"
     },
     {
      "read": "\"Castor. The market is real, and it never ends. Bring the yacht and the girl to the hundred and twelfth and you will sell to it forever. She will refuse. Do not let her refuse. Burn this. — O.\"\nSomeone has circled **112** twice, hard enough to tear the paper."
     },
     {
      "ul": [
       "Hold it next to the hymn-book: same hand, no roll. This is the \"letter in the old handwriting\" Ilsabet's log talks about.",
       "**Who \"O.\" is stays a mystery tonight.** It's Oriel Ashgrave's hand (the man behind the Choir, and Talia's old patron), but nobody aboard can say so. Talia can: showing her this letter is the trigger for her last secret (stage 5 in her bible). Talia isn't here tonight, so they carry it home.",
       "Garrus or Antonio touching it while thinking about the singing: Wisdom save DC 12 or 1 Corruption, and they hear a warm, patient man's voice say {{\"We kept your room.\"}}",
       "The letter is Claude's addition. If you don't want the Oriel thread moving yet, leave it out: the vault is just money and two Revellers."
      ]
     },
     {
      "p": "**The radio log** (room 5):"
     },
     {
      "read": "\"Scout ship Hesper's Due, Lieutenant Cael Mabrenn. Position follows. We've found the source of the singing. It's not a signal. It's a voice. It's beautiful. We're following it in. Tell Mother I'm sorry. Tell her I'll be home for—\" (static)"
     },
     {
      "h": "Back to Ironjaw"
     },
     {
      "p": "The drive goes on the tug. If Garrus gives her the message, play it quiet. She reads it twice. {{\"Get out of my office.\"}} Later that night a bottle of real amasec shows up at their ship (the Vox is loaded)."
     },
     {
      "h": "If they skip the yacht or sell out"
     },
     {
      "ul": [
       "**Sell the drive to Strand:** 3,000₮. Ironjaw hears within a day; no free repairs, no free docking, full price forever.",
       "**Pay Nix to fetch the drive for them:** 1,000₮ on top of her fee. They miss the logs, and Castor is still out there (he'll be back with a new yacht and a new sales pitch).",
       "**Take Castor's deal:** any crew there draw on him themselves. If they really go through with it, it's a campaign-changing betrayal: stop and talk about it.",
       "**Never go:** Strand strips it in 3 days. Tobble's last recording shows up for sale in the night market. Repairs cost 6,000–8,000₮."
      ]
     }
    ]
   },
   {
    "id": "8-the-tonic-menu",
    "title": "8 · The tonic menu",
    "blocks": [
     {
      "p": "Sold by the vending machine in the tonic bar (room 4), for Thrones. In the app: Shops → **The Clarity Bar (vending shrine)**. After the yacht, the night market in the Hush sells one random tonic at 1,000₮ each visit."
     },
     {
      "p": "**How a tonic works:** drink it as a bonus action. Within the next minute, cast its spell once as an action (no components; save DC 15, spell attack +7). Afterward roll a d20: on a 1, gain 1 Insanity and hear three notes for an hour."
     },
     {
      "table": [
       [
        "Tonic",
        "Spell",
        "Level",
        "What it does",
        "Price"
       ],
       [
        "Spark",
        "Lightning Bolt",
        "3",
        "100-ft line, 8d6 lightning, Dex save for half",
        "750"
       ],
       [
        "Kindle",
        "Fireball",
        "3",
        "20-ft radius up to 150 ft away, 8d6 fire, Dex save for half",
        "750"
       ],
       [
        "Lullaby",
        "Hypnotic Pattern",
        "3",
        "30-ft cube; anyone who fails a Wis save is dazed and does nothing for up to a minute",
        "750"
       ],
       [
        "Molasses",
        "Slow",
        "3",
        "Up to 6 enemies make a Wis save or move and act at half speed for a minute",
        "750"
       ],
       [
        "Encore",
        "Mass Healing Word",
        "3",
        "Up to 6 allies heal 2d4+3 each (bonus action)",
        "750"
       ],
       [
        "Hailstorm",
        "Ice Storm",
        "4",
        "20-ft radius, 2d10 bludgeoning + 4d6 cold, Dex save for half",
        "1,250"
       ],
       [
        "Undertow",
        "Evard's Black Tentacles",
        "4",
        "20-ft square of grabbing tentacles: 3d6 and restrained on a failed Str save",
        "1,250"
       ],
       [
        "Doorway",
        "Dimension Door",
        "4",
        "Teleport up to 500 ft, bringing one friend",
        "1,250"
       ],
       [
        "Gone",
        "Greater Invisibility",
        "4",
        "Invisible for a minute, even while attacking",
        "1,250"
       ]
      ]
     }
    ]
   },
   {
    "id": "9-tonight-s-fights-and-how-hard-they-are",
    "title": "9 · Tonight's fights and how hard they are",
    "blocks": [
     {
      "p": "**Five characters at level 6:** Antonio, Garrus, Gaius, Polly and Silvian. With those five ticked in **⚔ Encounter → Who's here**, the app sets the yacht fights one step up (Tougher) and Castor As written. That was checked against the app's own numbers. If Talia comes too, nothing changes: the yacht fights stay Tougher and Castor stays As written."
     },
     {
      "table": [
       [
        "Fight",
        "Map (🗺 Maps, search)",
        "Enemies (all in the Bestiary)",
        "Step",
        "How hard"
       ],
       [
        "Nix (only if they insult or attack her)",
        "\"Saint Ossian's Lament (derelict yacht)\"",
        "**Crowmother Nix** + **5 Rustcrow Scavenger**",
        "Tougher",
        "Medium. Nix gives up at half HP."
       ],
       [
        "The gala (Promenade)",
        "\"Lament: the Founder's Promenade\"",
        "**5 Gilded Reveller** + **Third-Eye Prodigy**, then **4 Gilded Reveller** on the galleries (wave)",
        "Tougher",
        "Medium: lots of weak enemies. Gaius loves it. Skipped if they use the servants' door."
       ],
       [
        "Strand's men (race at 3)",
        "Same map, wave \"Strand's men\"",
        "**4 House Trooper**",
        "As written",
        "Easy. They retreat at half strength, and talking works."
       ],
       [
        "Cargo hold",
        "\"Saint Ossian's Lament (derelict yacht)\"",
        "**3 Rustcrow Scavenger**",
        "Tougher",
        "Talk them down (DC 12)."
       ],
       [
        "Engine room (only if they touch the girl)",
        "\"Lament: the engine room\"",
        "**Void-Warden** + **Vial-Cherub** (+3 **Gilded Reveller** if Castor's alarm is full)",
        "As written",
        "Hard for one monster: two drill hits are about 32 damage, about 50 once it's enraged. **Keep Silvian off its front**; Gaius is the one to stand there. It stops if everyone backs 30 ft away from the girl."
       ],
       [
        "**Castor (boss)**",
        "\"Lament: the Founder's sanctum\"",
        "**Patriarch Castor Vey, the Founder** + **2 Gilded Reveller** + **Third-Eye Prodigy** (+2 twice from his room trick)",
        "As written",
        "Hard, as a boss should be. Section 6 has the numbers and the safety valves."
       ],
       [
        "The vault (after Castor)",
        "Same map",
        "**2 Gilded Reveller** inside",
        "As written",
        "Easy. A last laugh."
       ]
      ]
     },
     {
      "h": "So nobody gets wiped"
     },
     {
      "ul": [
       "A realistic night is **three fights**: the gala (or Strand's men), maybe the engine room, and Castor. Skip the optional ones if the clock is past 2:00.",
       "They start the yacht fresh from the long rest, with Heroic Inspiration. **The short rest** while the drive comes out (section 5) is the heal before the boss. Remind them.",
       "Crake's \"Doorway\" tonic (Garrus) and the Clarity Bar's \"Encore\" (mass heal, 750₮) are the panic buttons.",
       "When someone drops to 0, Castor stops to gloat instead of finishing them: {{\"Write that down, someone. That's what the market thinks of you.\"}}",
       "Mid-fight, **Easier +** in ⚔ Encounter drops the step at once and keeps the damage already done."
      ]
     }
    ]
   },
   {
    "id": "10-the-cousins-in-combat-three-cousins-t",
    "title": "10 · The cousins in combat: three cousins, two players",
    "blocks": [
     {
      "p": "Out of combat you voice all three. In combat, each player runs their own character plus one cousin, the same pairs as last game, and you run Silvian."
     },
     {
      "table": [
       [
        "Cousin",
        "Run in combat by",
        "Why"
       ],
       [
        "**Gaius** (brute, 77 HP)",
        "Izzi (Antonio's player)",
        "Izzi ran him last game. Simple to play: rage, hit, \"Get behind me\"."
       ],
       [
        "**Polly** (techie, 52 HP)",
        "Gabe (Garrus's player)",
        "Gabe ran him last game. \"The Box\" sentry, darkvision, the drive rolls."
       ],
       [
        "**Silvian** (sneak, 39 HP)",
        "You",
        "He's the pilot and the fragile one. You keep him out of the Warden's way, and it means three tokens each is never asked of anyone."
       ]
      ]
     },
     {
      "p": "If a player is bored, or one player goes quiet, hand them Silvian: it's one click and works mid-fight."
     },
     {
      "h": "To change who's coming or who runs whom (GM screen)"
     },
     {
      "ol": [
       "**Bring a cousin along, or leave one home:** on the Party list, each companion has a button: **🚀 Leave on ship** or **↩ Bring back**. On the ship means no map token, no initiative, and not counted in Who's here.",
       "**Hand a cousin to a player:** click the cousin's name in the Party list (or their token on the map) to open their drawer, then open its **Controls** tab. There is **RUN IN COMBAT BY**, a dropdown with every player character. Pick one. The party card then says \"Run by Antonio\" (or Garrus).",
       "**Take a cousin back:** same dropdown, pick **You (GM)**. It takes effect straight away.",
       "The dropdown warns you if a player \"already runs\" someone, but it doesn't stop you. One player can run two cousins."
      ]
     },
     {
      "h": "What the players see and do"
     },
     {
      "ul": [
       "On the map, they can **drag their cousin's token** exactly like their own. **Clicking it** opens that cousin's actions panel: Loadout (with \"Target on map\"), Spells, Features (the signature moves are under Feats & doctrine), Stims and Skills.",
       "Their party panel shows the cousin under **\"Yours to command\"**. Each cousin rolls its own initiative. You apply enemy damage to a cousin like anyone else."
      ]
     },
     {
      "h": "Before the first fight on the Lament (one minute)"
     },
     {
      "ol": [
       "Load the map. In **🛠 Map tools**, press **👥 Place the party**. Five tokens appear: Antonio, Garrus, Gaius, Paulianus, Silvian.",
       "Open **⚔ Encounter** and check **Who's here** shows those five. That's what sets the difficulty."
      ]
     }
    ]
   },
   {
    "id": "11-random-events",
    "title": "11 · Random events",
    "blocks": [
     {
      "p": "Quick moments. Both tables also live in the app as standing tables, each with a 🎲 Roll button on the Tonight's session page. Roll the tug once on the way out; roll the Lament table whenever the pace drops between rooms, two or three times a night."
     },
     {
      "h": "On the tug out (d6)"
     },
     {
      "ol": [
       "Hold music. Silvian insists the tug has \"the good vox\". It only plays the Ledger House's hold music: \"Your debt is important to us. You are caller number... four hundred... and twelve.\" For the whole trip.",
       "Space toll. An Ork toll-drone pulls alongside: \"SPACE ROAD TAX. TWENTY FRONES.\" Silvian outflies it (Dex DC 12), or they pay, or it slaps a parking clamp on the tug. The tug flies fine; it just honks every ten seconds until someone shoots the clamp off.",
       "Champagne debris. Frozen bottles from the yacht drift past the window. One is real amasec (150₮). Garrus's mag boots let him walk out on the hull and grab it (Athletics DC 10); anyone else, DC 15 or they're dangling on a tether.",
       "Overtaken. Strand's shuttle flashes past, all cream and gold, and its pilot says on the open channel: \"On your left.\" (Tonight this is the gate race in section 3: if you roll it, they lost the race.)",
       "Space-sick. Polly throws up in his helmet. He blames the sandwiches. His Founding Member pin floats off; catching it is a Dex DC 10. If nobody catches it, Polly sulks: disadvantage on his first attack aboard, and he can't use the servants' door.",
       "A beacon. Nix's little tour pod is drifting loose with its pilot, Kettle, inside, out of fuel and terrified. Towing it costs ten minutes. Kettle tells them three tourists are still alive in the radio room, and one of them is \"a Strand\"."
      ]
     },
     {
      "h": "Aboard the Lament (d10)"
     },
     {
      "ol": [
       "The ship's speakers play an ad: \"Tired of paying for things? Become the thing people pay for. Founding Membership: because the Throne never sent YOU a thank-you card.\" Castor's voice. Nothing else happens.",
       "A cleaning servitor has polished the same brass statue of Castor for a year and worn its face off. If anyone talks to it, it follows them politely offering warm towels, which helps nobody, all night.",
       "The tipping machine. A gilded automat at the next doorway asks: \"Would you like to leave a tip? 18% · 22% · 25%.\" Ignoring it locks the door for one round. Punching it opens it. It says \"Thank you!\" either way.",
       "Lights out for a minute. A little girl giggles from inside a vent. When the lights come back, a trail of Thrones leads toward the engine room (1d6 × 10₮ if they pick it up).",
       "A frozen guest at a table is still holding a full bottle of Clarity. Taking it: one random tonic (section 8). The hand comes with it.",
       "A camera-skull follows them and reads out each person's estimated net worth. Garrus scores highest. Antonio comes out negative. Polly's says \"BRONZE\". Silvian's says \"UNDISCLOSED\", and he looks very pleased.",
       "Gravity hiccup. The deck tilts ten degrees for a moment. Glasses, chairs and Thrones slide; 1d6 × 10₮ ends up at someone's feet, and anyone on a railing or gallery makes a Dex save DC 10 or falls prone.",
       "Two Gilded Revellers waltz past, oblivious. They only fight if someone interrupts: \"Excuse me, we're DANCING.\" (On whatever map you're on: ⚔ Encounter → quick add → \"Gilded Reveller\" × 2.)",
       "A brass plaque plays one of Castor's speeches by itself. Under it, Antonio hears the three notes. Wisdom save DC 12 or 1 Insanity.",
       "A Void-Warden's whale-groan shakes the whole deck. Somewhere far off, a girl's voice: \"Mister Warden! More guests!\" Tick Strand's race if they're dawdling."
      ]
     }
    ]
   },
   {
    "id": "12-vox-endings-and-table-tools",
    "title": "12 · Vox, endings and table tools",
    "blocks": [
     {
      "h": "Vox ready on the GM screen (Vox tab)"
     },
     {
      "p": "The ones for tonight start with **\"S7\"**. The spent Session 6 ones (the Coffin Stack, Nessa's check-in, the cleaners, Strand's race 1 and 2) are gone."
     },
     {
      "ul": [
       "**Opening:** S7 · Footfall Traffic Control: ground stop (everyone) · S7 · Oskar: held at the gate",
       "**The Claw:** Ironjaw: no pilot · Silvian: family rate",
       "**Strand:** have you seen my nephew? (any time now) · Strand: my permit (race 3)",
       "**The yacht:** the Founder's welcome · Nix · the servants' door reader (Polly's pin) · Castor: a bronze member · Castor: Crake's pin at the grand airlock · Castor live 1–4 (live 4 now pours five glasses) · Antonio only: the sanctum · **the letter in the vault** (handout, send to whoever reads it)",
       "**Talia:** S7 · Talia: sold (send mid-session, about when they reach the engine room)",
       "**After:** Ironjaw: thank you · Antonio only: she sang beautifully · Thank you for bringing her home · Nessa: your review",
       "**Side threads:** Pit fight 2 promo · Brennick: no hard feelings, plus the Pit, Luigi, Hush and street-event Voxes, which are untouched."
      ]
     },
     {
      "h": "Back at the Claw"
     },
     {
      "ul": [
       "The drive goes on the tug's clamp; Silvian flies it home. Ironjaw's crew fit it in 3 days: free repairs and a free month's berth.",
       "If Garrus gives Ironjaw her son's message, play it quiet. She reads it twice. {{\"Get out of my office.\"}} Later that night a bottle of real amasec shows up at their ship (Vox \"Ironjaw: thank you\").",
       "If they bring Percival back, Strand owes them a favour. If they bring Junia Quill back, knock 1 off the debt clock."
      ]
     },
     {
      "h": "Ending the night (pick one)"
     },
     {
      "ul": [
       "**After the yacht:** as the tug pulls away, every light on the dead yacht comes on at once, the big-band record starts again, and on every channel a voice that isn't Castor's: {{\"Thank you for bringing her home.\"}} Cut.",
       "**If they never got there:** end on the tug ride out. The violet light in the dome turns toward them. {{\"Welcome, Founder.\"}} Cut.",
       "**The review:** back at their ship, Antonio gets a Vox from the Coffin Stack: {{\"Thanks for staying at 14C! Your host left you a review: ONE STAR. Guests did not complete checkout chores. Guests brought a cult.\"}} Cut.",
       "**The letter:** if they opened the vault, end on Talia on the ramp of their ship, counting Strand's money. Someone hands her the letter. She reads one line, goes very still, and folds it up again. {{\"Where did you get this?\"}} Cut. (Next session opens on that question.)"
      ]
     },
     {
      "h": "Names on the fly (d10)"
     },
     {
      "ol": [
       "Mags Ottenbrau",
       "Brother Fenn",
       "\"Two-Shots\" Darr",
       "Pell Hask",
       "Old Sorrow",
       "Teska Vane",
       "\"Rat-King\" Ollo",
       "Dorrit Vey (a Founder's widow)",
       "Snikrot the ticket grot",
       "Lady Amalthea Crane (Founding Member #3)"
      ]
     }
    ]
   },
   {
    "id": "13-if-talia-comes-instead",
    "title": "13 · If Talia comes instead",
    "blocks": [
     {
      "p": "If the players won't sell Dask, or you'd rather use Talia tonight:"
     },
     {
      "ul": [
       "**Someone has to guard Dask.** Silvian did it last game and will do it again with a sigh. Then Ironjaw flies the tug herself, grumbling, drops them at the door and backs off a hundred metres: {{\"Vox me when you've got it. I'm not parking next to that thing.\"}} The gate race is Ironjaw's roll (Dex +4) instead of Silvian's.",
       "**In the app:** press **🚀 Leave on ship** on Silvian and **↩ Bring back** on Talia. Five again (Antonio, Garrus, Gaius, Polly, Talia): every fight comes out the same as in section 9. All six (no Dask guard, Dask locked in the brig): same steps too.",
       "**Talia runs herself** (you). She's meant to feel overpowered: let her have the big shot that ends a fight.",
       "**What changes in the story:** the night-watch scene can still happen before they leave. Aboard, Talia goes quiet every time the three notes play (Insight DC 13: she's heard them before, and she won't say where). In the vault she reads the letter first: {{\"...Burn this.\"}} She doesn't. She folds it and puts it inside her jacket, and if anyone asks: {{\"Later. Not here.\"}} That starts her stage 5 early, so only do it if you want it.",
       "Castor goes for her: {{\"A Sister. In my house. How delightfully lapsed of you.\"}}"
      ]
     }
    ]
   },
   {
    "id": "14-after-the-lament-and-loose-ends",
    "title": "14 · After the Lament, and loose ends",
    "blocks": [
     {
      "h": "What they can do next (Session 8 and on)"
     },
     {
      "ul": [
       "**The Hush** (main line, Act 1 stop 2): Sabine's 3,000₮ to bring her flock home. The siege has been going for 40 days. The wall in the singing room holds the next piece of the route. Prepped in the app already (the siege map, Voxes, Hollis).",
       "**Their ship** needs 3 days to get the drive fitted (free, if they brought it back for Ironjaw). That's three days on Footfall for side threads.",
       "**Side threads still open:** Gristle's banner (Second Skin armour, 15,000₮ value), Pit fight 2, the Wazbolt bounty, Venn's collection, Luigi's Final Appeal, the scams and side hustles page, and Marus's d6 every session.",
       "**A Navigator:** Sabine said they'll need one and doesn't know any on Footfall. Theirs is dead on the throne. Leave this open; it's a good question for them to chase."
      ]
     },
     {
      "h": "Say out loud at the table (so the transcript job catches it)"
     },
     {
      "p": "Which door they used, what happened to Pim, whether Castor is dead, whether they opened the vault and kept the letter, whether Ironjaw got her son's message, whether Talia sold Dask, and how much of Talia's story they heard."
     }
    ]
   }
  ]
 }
]/*END*/;
