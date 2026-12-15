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
       "**Acolyte Bram** (Saints & Sundries) is the Choir's courier, paid with Dario Vell's money. He's also selling **Saint Ozzimpia's Blessed Drops**: \"You stop being hungry. Then you stop being.\" (They're harmless. Mostly.)",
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
  "date": "2026-12-15",
  "pdf": "session-5-doorbusters-and-the-free-vessel.pdf",
  "sub": "GM cheat sheet · Tue 15 Dec, 7–10 PM · Party: Antonio Sopranius (Bard 6, Whispers), Garrus Rook (Eldritch Knight 6) + Captain Talia + cousins Gaius, Silvian, Paulie (GM-run) · Prisoner: Dask · Ship: *Reckoner's Due*, first berth, crippled · 1 gp = 10 Thrones (₮)",
  "goals": [
   "Get out of the Pit: collect from Grubnatz, dodge Mikko's questions",
   "Shop for the Lament (void suits, medkits); roll for Morris",
   "Strip the Saint Ossian's Lament and beat the Founder: drive, Ilsabet's log, the son's message"
  ],
  "sections": [
   {
    "id": "0-read-this-first",
    "title": "0 · Read this first",
    "blocks": [
     {
      "h": "Where we stopped (Wispr, end of Session 4)"
     },
     {
      "ul": [
       "They're **still in the pit**, standing in Gretchin bits. The ladder came down, the Gabagools pulled it up, and you asked \"do you ascend?\" Nobody answered. **Start there.**",
       "**Payout is already on the sheets** (500 each + Garrus's 1,500 bet). Sheets now: **Garrus 2,611₮, Antonio 1,995₮** (4,606₮ between them).",
       "**Grubnatz still owes them 1,500₮** for spiking Rokky's water. Rokky is dead. Nobody caught them. Yet.",
       "**Pit ladder: 1 of 10 won.** Fight 2 pays 1,000₮ each.",
       "**Salvage Writ** in Garrus's inventory: the tug to the *Saint Ossian's Lament* is theirs whenever they want it.",
       "Also held: ~10,000₮ of Ashgrave promissory notes, a servo motor (sellable), Medi-stimm, detox injector. Dask is still in the cargo bay with Paulie.",
       "You said it last week: {{\"I really thought you guys would go shop.\"}} Tonight they will. §2 is built for it."
      ]
     },
     {
      "h": "Tonight's shape"
     },
     {
      "table": [
       [
        "Time",
        "What"
       ],
       [
        "0:00–0:15",
        "§1 Out of the pit: the crowd, Grubnatz's \"payment\", Rokky's coach and the bottle, fight 2 offered"
       ],
       [
        "0:15–1:15",
        "§2–3 Shopping and the other districts. Roll for Morris (🎩). Every stop ticks the Strand clock."
       ],
       [
        "1:15–2:45",
        "§4 The *Saint Ossian's Lament*: the free vessel"
       ],
       [
        "2:45–3:00",
        "Ending (§7)"
       ]
      ]
     },
     {
      "p": "If they take ladder fight 2 tonight (§1), the Lament probably becomes the Session 6 opener. That's fine: end on the tug ride out (§7)."
     },
     {
      "h": "Open quests (all in the app's Quest log)"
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
        "The main event. Fully keyed.",
        "4"
       ],
       [
        "Get the *Reckoner's Due* flying",
        "Solved by the Lament, or by Pit money",
        "4"
       ],
       [
        "Read the Codebook's verses",
        "The Lament gives the next piece",
        "5"
       ],
       [
        "Mother Sabine's missing flock (MAIN)",
        "Dangle if they visit the Shrine",
        "5"
       ],
       [
        "Decide Dask's fate",
        "Still four buyers",
        "5"
       ],
       [
        "The Ashgrave debt",
        "Venn wants a meeting",
        "5"
       ]
      ]
     },
     {
      "p": "New tonight (not in the Quest log): **Who killed Da Stallion?** (§1) and the **Pit ladder**."
     },
     {
      "h": "Clocks"
     },
     {
      "p": "Strand's race **0/4** (restarts tonight, §3) · Mikko's suspicion **0/3** (new, §1) · Ledgerer debt 0/8 · Footfall Heat 0/6 · Maw collapses 0/12."
     },
     {
      "p": "Your rules, always on: every enemy below is in the Bestiary (names in **bold**), every fight has a ready-made map under Map → Footfall locations, and no statblocks in this sheet."
     }
    ]
   },
   {
    "id": "1-out-of-the-pit-10-15-min",
    "title": "1 · Out of the pit (10–15 min)",
    "blocks": [
     {
      "read": "**Read aloud:** The ladder clangs back down. Above you the Pit is a wall of noise: Orks stamping on the bleachers, a Gretchin banging two pans together, somebody chanting \"GA-BA-GOOLS\" and getting it slightly wrong. As you climb, a camera-skull with a GROTFLIX sticker swoops down to your faces. At the top, Grot medics are already dragging the bits of the Horde of Horrors away in a wheelbarrow. Kaptin Gitgrabba spreads his arms like he invented you."
     },
     {
      "h": "Gitgrabba"
     },
     {
      "p": "{{\"Not bad for fresh meat! Not bad at ALL. Da crowd likes ya. Da crowd never likes anyone.\"}} He offers **ladder fight 2, Squig Stampede**: {{\"Tomorra, ninf bell. Or right now, if ya fink ya 'ard.\"}} 1,000₮ each. Map **\"Pit ladder 2\"**: **6 Attack Squig + 1 Bomb Squig** (pre-placed). One of them is ticking."
     },
     {
      "ul": [
       "Grubnatz won't take bets on them for fights 1–3 (\"too easy\").",
       "The Mad Dok patches them after fights 3, 6 and 8 (short rest, 50₮ each \"plus parts\")."
      ]
     },
     {
      "h": "The Grotflix post-fight presser"
     },
     {
      "p": "A Gretchin with a vox-horn and a clipboard: {{\"Flappy Jacks! Flappy Jacks! How does it feel? Who do you want next? Is it true you're an Inkwizitor?\"}} Whatever Antonio says gets replayed on every screen in the Pit for a week. Then **Snazz Paulz** barges into frame: {{\"Oi! Flappy Jacks! Ya beat some GROTS. I beat a GRANDAD. You an' me. Clip dat. Drink PRYME.\"}} (Hook for ladder fight 5, or a grudge match whenever.)"
     },
     {
      "h": "Grubnatz pays up (sort of)"
     },
     {
      "p": "A Gretchin runner brings them up the rope-ladder to Grubnatz's loft: velvet cushions, a stolen chandelier, a tiny Ork in a huge chair. {{\"Lovely work. LOVELY work. Fifteen hundred, as promised.\"}} He pushes over a fat stack of DraftSquigz slips."
     },
     {
      "read": "**The joke:** it's **1,500 in \"Bonus Bets\"**. Non-withdrawable. Must be wagered ten times before they can be cashed out. Can only be bet on long shots. \"Terms and conditions\" are a scroll he unrolls across the floor."
     },
     {
      "ul": [
       "**Get real Thrones:** Persuasion or Intimidation **DC 14** (Rosette: advantage). Success = 1,500₮ cash. Fail by 5+ = he pays 750₮ and the rest in bonus bets.",
       "**Antonio reads him:** he's terrified someone will connect him to the bottle. A threat to talk gets the full 1,500 instantly, plus an extra 500 \"for your discretion\". (Mikko clock +1: Grubnatz panics and pays Mikko off too, badly.)",
       "Bonus bets do work on the Pit: a long-shot bet with them on any undercard pays real Thrones."
      ]
     },
     {
      "h": "Who killed Da Stallion? (new thread)"
     },
     {
      "p": "In the fighters' tunnel: **Mikko**, Rokky's old coach, sitting on a bucket with Rokky's water bottle, sniffing it. Rokky's Gretchin girlfriend **Adreen** is sobbing into a towel. Mikko looks at Garrus a little too long. {{\"Thirty years I been givin' dat kid water. I know what water tastes like.\"}}"
     },
     {
      "p": "Meanwhile every screen in the Pit runs a trailer: **WHO KILLED DA STALLION? A Grotflix Original True-Crime Series.** A Gretchin podcaster, **Gubbins of \"Grotcast: Unsolved\"**, is interviewing anyone who'll stand still, including the party."
     },
     {
      "table": [
       [
        "Mikko's suspicion 0/3",
        "Ticks when"
       ],
       [
        "+1",
        "They're seen near Grubnatz's loft · they boast about the fight · Gubbins catches them lying on mic (Insight vs their Deception) · someone has the bottle tested (the Mad Dok, 100₮)"
       ],
       [
        "−1",
        "They pay for Rokky's funeral (300₮; Adreen will remember) · they steer Gubbins at Grubnatz (Deception DC 13)"
       ],
       [
        "3",
        "Mikko and Rokky's old crew come for them one night: **Ork Nob** (Mikko) + **4 Ork Boy**, map \"Footfall: the Spine and districts\" or \"The Pit\". Mikko yields at half HP and just wants to hear them say it."
       ]
      ]
     },
     {
      "p": "If they frame Grubnatz instead and it sticks, Gitgrabba throws Grubnatz in a debtor cage and the party can claim his loft as their \"fighters' suite\". Dark and funny; let them earn it."
     }
    ]
   },
   {
    "id": "2-shopping-they-will",
    "title": "2 · Shopping (they will)",
    "blocks": [
     {
      "h": "The money"
     },
     {
      "table": [
       [
        "Source",
        "₮"
       ],
       [
        "Garrus + Antonio, on the sheets",
        "4,606"
       ],
       [
        "Grubnatz, if they get cash",
        "+1,500 (+500)"
       ],
       [
        "Ladder fight 2, if they take it",
        "+1,000 each"
       ],
       [
        "Sell the servo motor (Granny Ferris)",
        "+1,500"
       ],
       [
        "Ashgrave promissory notes (10,000 face)",
        "Ledger House 25% = 2,500 · Granny Ferris 15% in goods · Strand 35% = 3,500 (but then he owns a piece of their debt)"
       ]
      ]
     },
     {
      "p": "Repairs still cost **6,000–8,000₮** if they skip the Lament. Say it out loud when they're about to blow it all on a power sword."
     },
     {
      "h": "How to run it"
     },
     {
      "ul": [
       "GM screen → **Shops** tab → **📣 Show wares**. Stock is random per visit; prices stick.",
       "Haggle: one Persuasion. **DC 12** = 10% off, **DC 16** = 20%. Fail by 5+ = price up 10%.",
       "Back rooms: bribe (50₮ doorman, steps of 100, 500 top tier), Intimidate, fast-talk or a favour.",
       "Rosette: advantage on fast-talk, except **Brass Uncle** and **Sister Gristle** (they've seen real ones: hostile, Heat +2).",
       "Five minutes of browsing, then something happens (§6A)."
      ]
     },
     {
      "h": "Morris the Magician (chance only)"
     },
     {
      "p": "Each time they enter a **new shop or district**, hit **🎩** on the GM command bar (10%, +5% per miss, max 50%). When he shows:"
     },
     {
      "read": "A tall cabinet on squeaky wheels rolls out of a side passage that wasn't there a second ago. The door bangs open, a cloud of purple smoke comes out, and then, after a long pause, a man in a powder-blue tuxedo with a hot-dish stain: {{\"Ope! Didn't see ya there. The Great Morrisini, real quick, for one night only.\"}}"
     },
     {
      "p": "Do one bad trick, open his shop (Shops tab), and **one player rolls the d1000** for the party's free item (951–1000 = Uranus Fudge Factory, the good stuff). Everything else costs too much; the free roll is the hook. If attacked, he steps into the cabinet and is gone. He leaves when they leave (💨)."
     },
     {
      "h": "Shop by shop: what's new, what's worth it"
     },
     {
      "p": "Tonight's parody theme: it's **Ascension Day sales week** on Footfall (the Emperor's holy day, which the merchants turned into a shopping season). Doorbusters, tariffs, subscriptions."
     },
     {
      "table": [
       [
        "Shop",
        "Tonight",
        "Good buys (₮)"
       ],
       [
        "**Brass Uncle's Arms** (Bazaar)",
        "\"BUY LOCAL. BUY BRASS.\" banner, aimed at Strand. Names every gun. Rosette fails.",
        "Frag grenade 500 · Krak/plasma grenades 2,000 · Bolt pistol 2,500 · Hellgun 2,500 · bolt shells, power cells"
       ],
       [
        "**Strand's \"MORE GUNS\"** (Bazaar, no shop card: use Brass Uncle's stock +30%)",
        "Prices up 30% \"because of Ork tariffs\". A lasgun for 1₮ with a 300₮ a month \"activation subscription\". Strand himself drops in if they linger (§3).",
        "Same guns, worse deal. The fun is the argument."
       ],
       [
        "**The Hacksaw Saint** (Spine)",
        "ASCENSION DAY DOORBUSTER: one chainsword at half price, at the opening bell. A queue of 40 armed people. (§6A, roll 1.) 10% off for a good fight story (Performance DC 12).",
        "Power sword 2,750 · Power axe 3,000 · Enforcer carapace 3,000"
       ],
       [
        "**Saints & Sundries** (Shrine)",
        "Acolyte Bram is selling **Saint Ozzimpia's Blessed Drops**: {{\"You stop being hungry. Then you stop being.\"}} (Harmless. Mostly.) He hums three notes. A free hymn charm with every purchase (Choir recruiting).",
        "Medi-stimm 500 · Greater medi-stimm 1,500 · Combat stimm 800 · Synth-skin 300"
       ],
       [
        "**The Junk Tithe** (Claw)",
        "Granny Ferris's ration bars now come 7 to a box of 12 (\"same great taste\"). Buys the servo motor for 1,500. Fits cybernetics.",
        "Void suit 1,000 (they'll want these for the Lament) · Servo-skull 1,200 · Bionic eye 2,000 · curio crate 200 a roll"
       ],
       [
        "**Gaunt-Ghhul's Memory Stall** (Bazaar)",
        "His geode hums when the hymn-book is near. Back room costs memories, not money.",
        "Psy-focus 1,000 (Antonio) · Writ of passage 500"
       ],
       [
        "**Wazbolt's Kustom Shop** (Pit)",
        "His self-driving grot buggy has been recalled (it drove itself into the Pit). Bribes in teef only.",
        "Big shoota 1,500 · Ork 'eavy armour 800 (Garrus can wear it; everyone will laugh)"
       ],
       [
        "**The Gilded Grox** (Spine)",
        "Ma Ketta: rooms 20/100, stew 5, rumours one per drink (§6C).",
        "Information"
       ]
      ]
     },
     {
      "gm": "**For the Lament:** if they ask what to buy for a dead yacht, Talia says: {{\"Void suits, something for the dark, and a medkit. And don't drink anything you find.\"}} Granny Ferris has the void suits."
     }
    ]
   },
   {
    "id": "3-the-other-districts-where-did-they-go",
    "title": "3 · The other districts (where did they go?)",
    "blocks": [
     {
      "h": "The Strand clock (0/4)"
     },
     {
      "p": "Tick once per stop in town before they head for the yacht (a shop, a bar, a long talk), or about every 45 real minutes."
     },
     {
      "table": [
       [
        "Ticks",
        "What happens"
       ],
       [
        "1",
        "Oskar on the Vox: Strand's shuttle is fuelled."
       ],
       [
        "2",
        "Oskar: it just left. Nix's price (§4) goes up 200₮."
       ],
       [
        "3",
        "Strand's crew is aboard the Lament: the House Strand twist (§4) happens for sure."
       ],
       [
        "4",
        "Strand's crew has the drive half out. Talk, buy or fight it back. If they still don't go, it's stripped by morning."
       ]
      ]
     },
     {
      "p": "Oskar's first Vox (send whenever they leave the Pit): the tug is theirs at first shift, and Ironjaw says \"move your arses\"."
     },
     {
      "h": "Where they might go"
     },
     {
      "table": [
       [
        "They go to…",
        "What's new tonight"
       ],
       [
        "The Claw / Ironjaw",
        "Ironjaw in her crane cab, watching the Lament's dark hull through a scope. {{\"Writ's good. Tug's fuelled. Stop shopping.\"}} Debtors in the Ledgerers' cages can upgrade to Cage+ (a little roof) for 10₮ a day."
       ],
       [
        "Bazaar of Hulls",
        "The Brass Uncle vs Strand price war is now a shouting match in the street with dueling vox-horns. Strand, if he's there: friendly offer to buy their promissory notes (35%) and, quietly, their debt."
       ],
       [
        "Ledger House",
        "Venn and the new **Pay-in-Four** plan (\"one organ per payment; choose from our convenient menu\"). He'll buy the notes at 25%."
       ],
       [
        "Shrine of the Last Light",
        "Mother Sabine, barefoot Ennie (hums), Bram's Blessed Drops. The servitor organ is unplugged in protest; the congregation hums three notes in perfect tune (§5)."
       ],
       [
        "Flophouse Row",
        "Contract work (guard 100₮ a day). The \"fully remote Senior Void-Engineer\" job-interview scam (§6A)."
       ],
       [
        "The Hush",
        "Dark, damp, humming. The Drowned Saint bar; the Ghost Market after lights-down. A stall sells **old bottles of Vey's tonic** (violet, glowing): {{\"See like a Navigator! Only slightly used!\"}} Foreshadow; don't let them drink it (Con save DC 13 or 1 Insanity and they hear singing for an hour)."
       ],
       [
        "Wall of Names",
        "A widow adds the *Penitent Fortune*. Attar Soloket, the blind astropath, reads stars for 300₮ (§5)."
       ]
      ]
     }
    ]
   },
   {
    "id": "4-the-saint-ossian-s-lament-the-free-ves",
    "title": "4 · The Saint Ossian's Lament: the free vessel",
    "blocks": [
     {
      "h": "The pitch in one breath"
     },
     {
      "p": "A utopia-gone-wrong in art-deco brass. **Patriarch Castor Vey**, head of a minor Navigator house, turned his family yacht into a sovereign \"free vessel\": **no tithe, no priests, no Throne, only merit.** The richest people in the Expanse paid 50,000₮ each to become Founding Members. He sold them **Clarity**, a tonic that let you see the way a Navigator sees. It worked. They saw the singing past the Maw. The gala never ended. **And Castor is still aboard, alive, watching them through his servo-skulls and talking to them over the ship's vox the whole way in.**"
     },
     {
      "p": "Parody, if the table wants it: a billionaire seastead with its own currency, a founder who won't stop giving speeches, child labour on the balance sheet, and a biohacker who stays young on his granddaughter's blood."
     },
     {
      "h": "The truth (GM only)"
     },
     {
      "ul": [
       "The yacht came through the Maw last week with nobody sane aboard and drifted to the edge of the Claw, 40 minutes out by tug.",
       "**Clarity is made from Navigator blood.** Ilsabet Ashgrave-Vey, Castor's granddaughter and the yacht's Navigator, was bled weekly. Castor took infusions to stay young (he's 200 and looks 50) and bottled the rest for the guests.",
       "Ilsabet used to steer for the Ashgrave dynasty. A man from the Lord-Captain (Oriel) came aboard at Port Wander and offered Castor \"a market that never ends\" if the yacht steered for the singing. Ilsabet refused. **Castor cut her throat himself.** Without a Navigator the yacht drifted out of the Maw. Her log proves the Ashgrave Navigator's death last year was murder too, and holds the **next coordinate fragment**.",
       "The guests who drank most are **Third-Eye Prodigies**; the rest are **Gilded Revellers**, still at the party.",
       "**Vial-Cherubs:** when one Navigator couldn't bleed enough, Castor bought orphans out of the Ledgerers' debtor cages and wired them to draw the leftover Clarity out of the guests, dead or alive. Each is guarded by a **Void-Warden**: one of the old hull-divers, sealed into his hardsuit for good.",
       "Factor Strand paid **Crowmother Nix** to strip it. Two Rustcrows are dead in the mirror salon, two are barricaded in the cargo hold. Nix is on her barge, scared to go in. Her side hustle: a \"Haunted Wreck Experience\" tour pod.",
       "**Ironjaw's son:** the astropath's signals log has a 20-year-old distress call from the scout ship *Hesper's Due*, signed **Lt. Cael Mabrenn**."
      ]
     },
     {
      "h": "Theme kit: what they see and hear"
     },
     {
      "ul": [
       "**Sights:** gold sunburst panels, black marble, brass ribs, frost on everything. Statues of the saint chiselled off and replaced with statues of Castor, chin up, pointing at the future. Champagne flutes frozen to tables. Banners: **WHAT YOU EARN, YOU KEEP.** · **THE EYE THAT SEES, OWNS.** · **NO TITHE · NO PRIEST · NO THRONE.**",
       "**Sounds:** a big-band hymn on a scratched record, looping. Polite laughter from rooms with nobody in them. The Void-Warden's moan through the hull, like a ship under strain. A little girl humming.",
       "**Money:** drifts of **Vey Marks**, the ship's own scrip, in every corner. Worth 0₮. The vending shrines only take Vey Marks.",
       "**Brochures** on every table: {{\"FOUNDING MEMBERSHIP: 50,000₮. Leave the Imperium behind. Lifetime oxygen not included.\"}}",
       "**Vey-Chimes:** brass speaking-plaques with the Founder's face that play his old recorded speeches (below). **Castor live** cuts in over the ship's vox (the Vox are loaded); his skulls follow the party everywhere."
      ]
     },
     {
      "h": "The five Vey-Chimes (old recordings; smug voice)"
     },
     {
      "ol": [
       "**Airlock:** {{\"Welcome, Founder. You have left behind the tithe-taker, the priest and the Throne itself. Aboard the free vessel, what you see, you own. And you, my friend, are going to see so much.\"}}",
       "**Promenade:** {{\"They asked me, 'Castor, who will scrub the latrines on a ship of geniuses?' I said: the market will provide. And it did. Servitors. Very affordable ones.\"}}",
       "**Tonic bar:** {{\"One sip of Clarity and you see as a Navigator sees. The colours! The currents! A little nosebleed is the price of vision. Side effects may include humming.\"}}",
       "**Engine room:** {{\"Some have called our little helpers 'children'. I call them the youngest entrepreneurs in the Expanse. Every one of them is paying off a debt. That's freedom.\"}}",
       "**Outside the sanctum:** {{\"Ilsabet refuses to steer for the voice. Ungrateful. Everything she has, I gave her. Everything I have... well, she gave me that.\"}}"
      ]
     },
     {
      "h": "Scene 1 · The tug out (5 min)"
     },
     {
      "p": "Ironjaw is at the tug's controls herself, chewing a bolt. She'll go as far as Nix's barge and no further: {{\"Somebody has to keep the engine warm. I've heard that song before.\"}}"
     },
     {
      "read": "**Read aloud:** The *Saint Ossian's Lament* hangs at the edge of the Claw's lights like a ballroom someone threw into space. A long hull of gold and black glass, sunburst fins, a prow where a saint used to be and a smug old man is now, carved in brass, pointing at the stars. Every window is dark except the dome at the top, where a violet light pulses, slow, like breathing. As the tug closes in, every vox on board crackles, and a recorded voice, warm and self-satisfied, says: *\"Welcome, Founder.\"* Clamped to her side is a scrapper's barge with its lights off, and clamped to that, swinging gently, a little brass ball with portholes and a hand-painted sign: WRECK TOURS · NIX'S HAUNTED EXPERIENCE · NO REFUNDS."
     },
     {
      "p": "If they fly the *Reckoner* instead: Talia, Piloting DC 12, or the drive coughs (+300₮ on repairs)."
     },
     {
      "h": "Scene 2 · Nix's barge (talk, deal or fight)"
     },
     {
      "p": "Nix on the Vox: {{\"Morning, sweethearts. Salvage law: whoever's still breathing. Problem is, the old man in there is still breathing. Not sure he should be.\"}}"
     },
     {
      "ul": [
       "**Deal:** Persuasion DC 15, or 300–500₮ (+200 if the Strand clock is at 2+), or a share of the scrap. She admits Strand hired her and hands over the deck plan (advantage on the first Investigation aboard). She warns them about \"the big brass ones\": {{\"Don't touch the little girls. Whatever you do.\"}}",
       "**Rosette:** Deception with advantage; she throws in her Strand contract.",
       "**Fight** (if they insult her): **Crowmother Nix + 4 Rustcrow Scavenger** on the barge. She surrenders at half HP.",
       "**The tour pod:** {{\"It's a premium experience. They signed a waiver. It mentions death thirty-seven times. I counted.\"}} Four tourists paid 2,000₮ each and went in nine hours ago. Three are alive in the comms nook: **Percival Strand** (Factor Strand's nephew, 19), **Junia Quill** (Ledgerer heiress) and **Tobble Wrent**, narrating everything to a vox-recorder for his followers. The fourth is in the mirror salon, smiling."
      ]
     },
     {
      "h": "Room by room (map: \"The Saint Ossian's Lament\")"
     },
     {
      "table": [
       [
        "Room",
        "What's there"
       ],
       [
        "Nix's barge",
        "Party starts here. Salvage crates."
       ],
       [
        "Boarding tube",
        "Frost. Big-band hymn music ahead. Antonio hears three notes under it. Vey-Chime 1 at the airlock. A servo-skull with a gold sunburst on its forehead drifts down to look at them, and Castor speaks for the first time (Vox: \"Castor 1\")."
       ],
       [
        "Founder's Promenade",
        "Toppled brass Castors, frozen champagne, drifts of Vey Marks, masked guests in deck chairs. Four are **Gilded Reveller**s playing dead (Perception DC 13 spots one breathing). They spring up giggling: {{\"Are you new money? You smell like new money.\"}} Shouting a Founder's motto at one (Deception DC 12) makes it stop and applaud for a round. Vey-Chime 2. After the fight: Castor 2. The House Strand twist happens here."
       ],
       [
        "Mirror salon (tonic bar)",
        "Couches, two dead Rustcrows and a dead tourist, all smiling. A vending shrine of glowing violet Clarity vials. Optional: a **Third-Eye Prodigy** (Castor's grandson Corvin, gold Founder's pin) holding court for the corpses. Vey-Chime 3."
       ],
       [
        "Comms nook",
        "The three tourists, barricaded; Tobble narrating. The astropath's empty cradle and the signals log (Ironjaw's son)."
       ],
       [
        "Cargo hold",
        "Two live **Rustcrow Scavenger**s behind crates. Talk down: Persuasion DC 12. Crates of Vey Marks (worthless) and a case of real wine (200₮)."
       ],
       [
        "Engine room",
        "The drive core. Plasma vents (hazard). A **Void-Warden** and its **Vial-Cherub** (Scene 3). Vey-Chime 4. Castor 3."
       ],
       [
        "Founder's sanctum",
        "Starts hidden. Vey-Chime 5 at the door. Castor 4 invites them in. The boss fight (Scene 5)."
       ]
      ]
     },
     {
      "h": "Scene 3 · The Void-Warden and the little one (engine room)"
     },
     {
      "read": "**Read aloud:** Something moans through the deck plates, low, like a hull about to give. Then you see it: eight feet of riveted brass hardsuit, three amber lenses for a face, a drill where its right hand should be. It isn't looking at you. It's watching a little girl in a stained party dress, who is kneeling by a dead man with a long brass needle, humming, drawing violet light out of him into the tank on her back. She looks up. {{\"Mister Warden, look. More sleepy guests.\"}}"
     },
     {
      "ul": [
       "**The Warden ignores them** unless they block it, threaten her, or attack it. They can sneak past (Stealth DC 12) or just walk past slowly. Nix warned them.",
       "**The moment the cherub is hurt or grabbed**, the Warden goes into Guardian's Fury and charges (Bestiary: Breaching Charge, auger grapple). It's CR 5 and hits like a truck. It fights to the end.",
       "The drive core is behind them. Sooner or later they have to deal with the pair to work on it (Scene 4)."
      ]
     },
     {
      "gm": "**The choice (once the Warden is down, or she's alone):**"
     },
     {
      "ul": [
       "**Free her:** Persuasion or Medicine DC 13 to calm her, or Garrus lays on Healing Hands and the violet drains out of her eyes. She falls asleep and wakes up a normal, terrified eight-year-old called **Pim**. If the Warden is still standing, it kneels beside her and stays there. Ironjaw takes her in. Next session Pim brings them a \"present\" (a Greater medi-stimm she found), and Venn sends a letter: Pim is Ledgerer collateral and they owe 300₮. (Pay it, argue it, or let Antonio deal with it.)",
       "**Harvest her tank:** a **Vial of Pure Clarity**. Drink it: for 1 hour, truesight 30 ft and advantage on saves against psychic damage, then roll Corruption and take 1 Insanity. Sell it: 1,500₮ in the Ghost Market. Pim doesn't wake up. Everyone in the room watched. Talia won't speak to whoever did it for a day."
      ]
     },
     {
      "h": "Scene 4 · Stripping the drive (skill challenge, ~1 hour in game)"
     },
     {
      "p": "3 successes before 2 failures. Any mix: **Athletics DC 13** (haul the core), **Tinker's tools or Int DC 14** (disconnect it safely), **Investigation DC 12** (find the coolant cut-off; advantage if they bring Dask, who knows drives). Each cousin can give advantage once."
     },
     {
      "ul": [
       "Success: clean. Two failures: damaged (repairs still free, half speed until fixed, 500₮). Each failure is loud: Castor is waiting for them (no surprise in the sanctum; he starts with his revellers already up).",
       "While they work, Castor talks: {{\"Careful with that. It's worth more than both of you. I've seen your accounts.\"}} The record skips to the three notes. Every time."
      ]
     },
     {
      "h": "Scene 5 · The Founder (boss fight)"
     },
     {
      "read": "**Read aloud:** The sanctum is round, under a dome of black glass, and it's the only warm room on the ship. Gold everywhere. Racks of violet vials. Brass pipes running down from the dome into great glass vats of glowing tonic along the walls. On the Navigator's throne sits a woman with a cloth over her forehead and her throat cut, and on the balcony above her, a tall, handsome old man in a gold smoking jacket is pouring two glasses of amasec. {{\"Gentlemen. Sit. You've done very well, and I respect that. So let's talk like adults. Let's talk like businessmen.\"}}"
     },
     {
      "p": "**Bestiary:Patriarch Castor Vey, the Founder** (CR 8 boss: legendary actions, lair actions, two phases) + **2 Gilded Reveller** (more rise as a lair action, max 4). If the Void-Warden is still alive and they left it, Castor calls it in at the start of round 3 (\"Staff meeting!\")."
     },
     {
      "p": "**Before the fight: the pitch.** He offers them Founding Membership, 50,000 Vey Marks each (worthless), a share of \"the market that never ends\", and the drive as a gift, if they steer the *Lament* for the singing on his behalf. Antonio's telepathy: he means every word, and he's already decided to kill them afterwards. Insight DC 14 reads the same. If they somehow agree: Talia draws on him herself."
     },
     {
      "table": [
       [
        "Phase",
        "How he fights"
       ],
       [
        "1 · The gentleman (full → half HP)",
        "Fights from the balcony with cane and gold laspistol. His refractor field halves ranged damage, so **someone has to get up there** (stairs, Athletics DC 12 to climb, or Misty Step). He never stops talking. Uses legendary actions to send revellers (\"Staff meeting\") and to give speeches (Founder's Address). Bonus action every turn: \"The Market Provides\" (disadvantage on someone's next attack: \"Think of the margins, son\")."
       ],
       [
        "2 · The third eye (Bloodied)",
        "He drinks the last vial of Ilsabet's blood (heals 2d10), tears off the cloth over his forehead, and the field shorts out. Now: **Navigator's Gaze** (30-ft cone, DC 17 Wis, 6d8 psychic, stun on a fail by 5+), **Warp Step** every turn, and he drops the act: {{\"Do you know what I SEE? I see the whole price of you. It isn't much.\"}}"
       ]
      ]
     },
     {
      "ul": [
       "**Lair (initiative 20):** Tonic Mist from the pipes (Con save DC 14 or poisoned + hear the singing) · Lights Out (he sees fine) · The Gala Goes On (two more revellers rise from the corpses).",
       "**Terrain:** the **tonic vats** (hazard squares along the dome) can be shot: each bursts in a 10-ft radius, Con save DC 13 or 2d6 poison and poisoned. Shoot one while he's next to it and it also ends his Founder's Field early. The **balcony** is half cover. The **throne** holds Ilsabet's body and the data-slate.",
       "Antonio hears the voice under the song as Castor's eye opens: {{\"Welcome, guests. We kept your room.\"}} Wisdom save DC 12 or 1 Insanity.",
       "When the third eye opens, it fixes on **Garrus** a heartbeat longer than anyone else. {{\"Oh. Interesting.\"}} Don't explain it.",
       "**Ending it:** at 20 HP he begs and offers everything (the codes to his private vault: 4,000₮ in real Thrones, his Founder's pin, the cane). He's lying about the vault being unguarded (2 Gilded Reveller inside). Killing him in the middle of his last speech is very satisfying. Taking him alive to Ironjaw: she has him hanged from a gallows crane by morning, and the Ledgerers sell tickets."
      ]
     },
     {
      "h": "What they find (read these out)"
     },
     {
      "p": "**Ilsabet's log** (on the slate in her lap; Navigator code: Investigation DC 14, or Talia helps):"
     },
     {
      "read": "\"Day 311. The Lord-Captain's man came aboard at Port Wander with a letter in the old hand. He asked for the Ashgrave route. I told him the Ashgrave Navigator took that route to his grave. He smiled and said, 'Yes. He did.'\"\n\"Day 318. Something is singing past the Maw. Grandfather says the guests love it. My eye won't close. The verse in the letter is a course: seventh light, three to the dark. At the hundred and twelfth, the Singer waits, under an eye that never blinks.\"\n\"Day 320. The Lord-Captain's man has promised Grandfather a market that never ends. He wants me to steer for the singing star. I won't. If you're reading this, I didn't.\""
     },
     {
      "p": "The next coordinate fragment: **\"under an eye that never blinks\"**. With the hymn-book verse, it gives the first full leg of a course (§5). Garrus touching the slate: the same faint pull from the Warp as the hymn-book."
     },
     {
      "p": "**The signals log** (comms nook; automatic if they search it and mention her son, otherwise Investigation DC 12):"
     },
     {
      "read": "\"Scout ship Hesper's Due, Lieutenant Cael Mabrenn. Position follows. We've found the source of the singing. It's not a signal. It's a voice. It's beautiful. We're following it in. Tell Mother I'm sorry. Tell her I'll be home for—\" (static)"
     },
     {
      "h": "The House Strand twist (clock at 3, or they're slow or loud)"
     },
     {
      "p": "A sleek shuttle clamps onto the Promenade. **4 House Trooper** in cream-and-gold. Strand on the Vox: {{\"Gentlemen. I have a writ that says this is mine. Shall we not be tiresome about it?\"}}"
     },
     {
      "ul": [
       "Ironjaw's writ beats his, on paper. Persuasion or Intimidation DC 14 makes the troopers wait for orders (the Rosette works on his men, not on him).",
       "If they rescued Percival: Strand withdraws, through his teeth. {{\"Do give my nephew back. I'll... consider us even.\"}}",
       "If it's a fight: in the Promenade; the troopers fall back to their shuttle at half strength. Castor watches on his skulls and applauds: {{\"Competition! Marvellous!\"}}"
      ]
     },
     {
      "h": "Scene 6 · Back to Ironjaw"
     },
     {
      "p": "The drive goes on the tug. If Garrus brings the son's message, play it straight and quiet. She reads it twice. {{\"Get out of my office.\"}} Later a bottle of real amasec arrives at the berth (the Vox is loaded)."
     },
     {
      "h": "Rewards in plain terms"
     },
     {
      "ul": [
       "**Free repairs** (her shipwrights fit the drive in 3 days) + **a free month's berth**.",
       "**Castor's loot:** the gold Founder's pin (800₮ to Granny Ferris, or keep it: it opens doors on any Vey property), his **power-cane** (use the Codex Power maul; 2,500₮ to sell), his gold laspistol (Codex laspistol, Mastercrafted), and the vault (4,000₮ real Thrones, if they search: Investigation DC 13).",
       "Carry-out: throne fittings (600₮), real yacht wine (200₮), Ilsabet's ring (her house seal: a clue first), sealed Clarity vials (Ghost Market 300₮ each; drinking one = see invisible things for an hour, Con save DC 13 or 1 Insanity), a sack of Vey Marks (0₮; Morris will swap one item for the whole sack because he thinks it's \"real neat\").",
       "The coordinate fragment (milestone) and the son's coordinates (Ironjaw wants to go there when they fly).",
       "Ironjaw's friendship: she warns them whenever someone asks about their ship.",
       "Tourists: Junia Quill = Ledgerer debt clock −1. Percival = Strand owes them. Tobble's recording = one famous day (advantage on one Persuasion on Footfall). Kettle sells them the tour pod for 300₮.",
       "Pim, if freed (Scene 3)."
      ]
     },
     {
      "h": "Bestiary & map for this job"
     },
     {
      "table": [
       [
        "Where",
        "Who (Bestiary)"
       ],
       [
        "Barge (only if the deal fails)",
        "Crowmother Nix + 4 Rustcrow Scavenger"
       ],
       [
        "Founder's Promenade",
        "4 Gilded Reveller (hidden at start)"
       ],
       [
        "Mirror salon (optional)",
        "1 Third-Eye Prodigy (hidden at start)"
       ],
       [
        "Cargo hold (surrender easily)",
        "2 Rustcrow Scavenger"
       ],
       [
        "Engine room",
        "1 Void-Warden + 1 Vial-Cherub (only fights if she's touched)"
       ],
       [
        "Founder's sanctum (boss)",
        "Patriarch Castor Vey, the Founder + 2 Gilded Reveller (hidden at start; up to 2 more rise)"
       ],
       [
        "Promenade (Strand twist)",
        "4 House Trooper"
       ]
      ]
     },
     {
      "p": "Map → Footfall locations → **\"The Saint Ossian's Lament (derelict yacht)\"**. Tick \"Place the planned enemies\": everything above except the troopers drops in where listed. The sanctum starts hidden."
     },
     {
      "h": "If they skip it, or sell out"
     },
     {
      "ul": [
       "Sell the drive to Strand: 3,000₮. Ironjaw hears within a day; repairs and berth are off and she charges full price forever.",
       "Buy Nix out completely (she brings the drive out): 1,000₮ on top. They miss the logs, and Castor is still out there. (He'll turn up again with a new yacht and a new pitch.)",
       "Take Castor's deal: Talia draws on him herself. If they really go through with it, it's a campaign-changing betrayal: pause and talk about it.",
       "Never go: Strand strips it in 3 days. Tobble's last recording turns up in the Ghost Market. Repairs cost 6,000–8,000₮."
      ]
     }
    ]
   },
   {
    "id": "5-the-other-open-quests-quick-angles",
    "title": "5 · The other open quests (quick angles)",
    "blocks": [
     {
      "h": "Read the Codebook's verses"
     },
     {
      "p": "With Ilsabet's log they have two pieces. Who reads stars: **Attar Soloket** at the Wall of Names (300₮): {{\"Not prayers. A path. It ends where something sings. There's a man standing on it, in a captain's coat.\"}} Or Ironjaw's charts (free, after the Lament), or Gaunt-Ghhul (wants what's sewn in the spine). Investigation DC 15, or DC 12 with help: the first leg of a course past the Maw into a region marked \"Forbidden\"."
     },
     {
      "h": "Mother Sabine's missing flock (MAIN)"
     },
     {
      "p": "Barefoot Ennie (14, hums) tugs a sleeve: {{\"Are you the ship from the Breach? Mother Sabine prays for people like you.\"}} 12 of the flock went into the Hush; 3,000₮, all the shrine has. Path and fights are in the app (Quest log → \"Running it\"; maps \"Shrine\", \"The Hush\", \"The singing room\")."
     },
     {
      "h": "Decide Dask's fate"
     },
     {
      "p": "Venn 500₮ (DC 15: 700) · the Pit's Orks 300₮ in teef · Snazz Paulz 600₮ as a ladder opponent · Talia's \"friend\" (Strand) 800₮. **New:** if they take Dask to the Lament he's useful in the engine room (advantage on the drive), and he stops humming the moment they board: he's scared of the ship."
     },
     {
      "h": "The Ashgrave debt"
     },
     {
      "p": "Venn's clerk Vox's (loaded). At the Ledger House: Pay-in-Four, Cage+, and a 2,000₮ a month schedule starting in 30 days. Persuasion DC 15: 1,500 a month and clock −1. Rescuing Junia Quill = clock −1."
     }
    ]
   },
   {
    "id": "6-random-events",
    "title": "6 · Random events",
    "blocks": [
     {
      "h": "6A · Street events (d12)"
     },
     {
      "ol": [
       "**Doorbuster.** The Hacksaw Saint opens its Ascension Day sale. Forty armed people rush one half-price chainsword. Anyone in the way: Dex save DC 12 or 1d6 bludgeoning and prone. Winning the chainsword: Athletics DC 15.",
       "**Grotcast: Unsolved.** Gubbins the Gretchin podcaster ambushes them with a vox-horn: {{\"Where were you when Da Stallion drank his last drink?\"}} (Mikko clock, §1.)",
       "**Deck-quake.** Gravity drops to half for a minute. A stall of live squigs floats away.",
       "**Tariff riot.** Strand's shop puts prices up 30% \"because of Ork tariffs\". An Ork customer takes it personally. (Brawl 1.)",
       "**The job interview.** \"Senior Void-Engineer, fully remote, equity in the ship!\" Step one: hand over your ship's access codes. Insight DC 12 spots it. (Brawl 8.)",
       "**Vey Marks to the Throne!** A sweaty man in a gold suit sells sacks of Vey Marks: {{\"Founding currency of the first free vessel! It's going to the Throne!\"}} (Foreshadows the Lament. They're worthless.)",
       "**The lottery chit.** A weeping man digs through Granny Ferris's scrap for his 12,000₮ Ledgerer chit. 10% to the finder (Investigation DC 15, an hour). Paid \"in convenient instalments over four hundred years\".",
       "**Lights die** across the deck. A hundred people hum three notes in the dark. The lights come back. Nobody mentions it.",
       "**Bricked arm.** A dock worker's bionic arm locks mid-handshake with a PC: his Omnissiah+ subscription lapsed. 10₮ unlocks it.",
       "**Roll for Morris** (🎩) right now, wherever they are.",
       "**Pickpocket** (Sleight of Hand +5) goes for the hymn-book. Perception DC 14: a grubby kid with a three-note charm round her neck.",
       "**The woman in grey** asks Antonio which Ordo he's with, then leaves without waiting. (A real Witch Hunter is on Footfall. Seed only.)"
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
        "Ork brawl (how Orks say hello)",
        "4 Ork Boy + 4 Gretchin",
        "The Pit / Footfall: the Spine"
       ],
       [
        "2",
        "Escaped squigs in the market",
        "3 Attack Squig",
        "Footfall: the Spine"
       ],
       [
        "3",
        "Press-gang won't take no",
        "2 Claw Warden + Warden Sergeant",
        "The Claw docks"
       ],
       [
        "4",
        "\"Inquisitor, eh? Prove it.\"",
        "Jory Kell + 2 Spine Knuckle",
        "The Gilded Grox"
       ],
       [
        "5",
        "Choir snatch team goes for the hymn-book",
        "Choir Whisperer + 2 Choir Cultist",
        "Footfall: the Spine"
       ],
       [
        "6",
        "Vell rent collectors lean on their shop",
        "2 Vell Family Soldier + Vell Capo",
        "Brass Uncle's"
       ],
       [
        "7",
        "Blackout: mutants through a floor grate",
        "4 Hush Mutant",
        "The Hush"
       ],
       [
        "8",
        "The \"recruiter\" tries it the hard way",
        "Bounty Hunter + 3 Underhive Ganger",
        "Flophouse Row"
       ]
      ]
     },
     {
      "p": "Heat: public brawl, no deaths +0 · public killing +2 · killing a Warden or shopkeeper +3. Whistle = 1d4 Claw Warden in 1d4 rounds."
     },
     {
      "h": "6C · Overheard on Footfall (d10, one per drink, bribe or favour)"
     },
     {
      "ol": [
       "\"Old Castor Vey sold seats on that yacht. A free ship. No tithe. Fifty thousand a head.\"",
       "\"Vey's tonic made you see like a Navigator. Bottles still turn up in the Ghost Market. Don't drink 'em.\"",
       "\"Nix sold tickets for a haunted-wreck tour. Four went in. Nix came back alone.\"",
       "\"Strand's paying double to whoever gets that drive.\"",
       "\"Rokky's coach is going round asking about a water bottle.\"",
       "\"Grubnatz never pays in cash. Ask anyone.\"",
       "\"Somebody's buying Ashgrave star charts in old dynasty coin.\"",
       "\"The Kasballica pay good money for anything about a dead Navigator.\"",
       "\"There's an Inquisitor on the station. Keeps his seal in a little leather wallet. Very modern.\"",
       "\"A man in a blue tux with a cabinet did a card trick at the Grox. The card was on fire. He said, 'Well, that's different.'\""
      ]
     }
    ]
   },
   {
    "id": "7-table-tools",
    "title": "7 · Table tools",
    "blocks": [
     {
      "h": "Vox ready in the GM screen (Vox tab)"
     },
     {
      "p": "The old Session 4 Vox are gone; these are loaded as **S5 …**:"
     },
     {
      "ul": [
       "**Out of the pit:** Gitgrabba's fight 2 promo · Grubnatz \"come collect\" · Grotflix true-crime trailer · Mikko (anonymous) · Snazz calls out Flappy Jacks",
       "**Town:** Venn's invitation · Vey Marks spam · Ironjaw: \"Really?\" (Inquisitor rumour)",
       "**Strand's race:** Oskar: tug at first shift · Oskar: shuttle fuelled · Oskar: it just left",
       "**The Lament:** the Founder's welcome (recording) · Nix · Castor live 1–4 (boarding, after the Promenade, engine room, the invitation) · Strand's writ · Antonio only: the sanctum · Ironjaw: thank you · Antonio only: she sang beautifully",
       "**Endings:** \"Thank you for bringing her home\" · Grotcast episode 2"
      ]
     },
     {
      "h": "Heat (0/6)"
     },
     {
      "p": "2 prices +10% · 3 Warden squad on their trail · 4 bounty + a Bounty Hunter · 5 the *Reckoner* is clamped · 6 the station turns on them."
     },
     {
      "h": "Names on the fly (d10)"
     },
     {
      "p": "1 Mags Ottenbrau · 2 Brother Fenn · 3 \"Two-Shots\" Darr · 4 Pell Hask · 5 Old Sorrow · 6 Teska Vane · 7 \"Rat-King\" Ollo · 8 Dorrit Vey (a Founder's widow) · 9 Snikrot the ticket grot · 10 Lady Amalthea Crane (Founding Member #3)"
     },
     {
      "h": "Ending the night (pick one)"
     },
     {
      "ul": [
       "**After the Lament:** as the tug pulls away, every light on the dead yacht comes on at once, the big-band record starts again, and on every channel, the voice: {{\"Thank you for bringing her home.\"}} Cut.",
       "**If they shopped and fought and never got there:** end on the tug ride out at first shift. The yacht's dome turns toward them as they approach. {{\"Welcome, Founder.\"}} Cut.",
       "**Grotcast:** back at the berth, every screen in the Claw plays *Who Killed Da Stallion?* Episode 2 ends on a blurry still: a gauntleted hand over a water bottle. \"Next week: the hand.\" Cut."
      ]
     },
     {
      "h": "After the session"
     },
     {
      "p": "Nothing to type: the Wednesday transcript run logs it. Say out loud at the table what they bought, whether Grubnatz paid in cash, and whether Ironjaw got her son's message."
     }
    ]
   }
  ]
 }
]/*END*/;
