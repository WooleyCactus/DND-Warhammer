/* Scams and side hustles: the Scams tab in the GM Command Center (gm.html). Built by tools/hustles.py from the page's HTML
 * (the PDF is printed from the same file). Blocks are the same as in session-plans.js. */
window.RTM_HUSTLES={
 "id": "hustles",
 "title": "Scams and Side Hustles",
 "pdf": "scams-and-side-hustles.pdf",
 "sub": "GM page for Footfall · works every session · Money is Thrones (₮) only · Section 1 is ready to run tonight. Sections 2 to 6 are there when you want them.",
 "clock": {
  "id": "ck-deposit",
  "name": "Deposit scam: Suspicion",
  "size": 6,
  "filled": 0
 },
 "sections": [
  {
   "id": "hu-1-the-deposit-scam-real-estate",
   "title": "1 · The deposit scam (real estate)",
   "blocks": [
    {
     "p": "**The con in one line:** they take a deposit on a coffin bunk they don't own, from as many people as will pay, and they get out before two buyers try to move in on the same night."
    },
    {
     "h": "How it starts"
    },
    {
     "ul": [
      "**They crash the open house.** If they pocketed deposits in the street event, that was selling day 1, and Suspicion starts at 1. The six couples come back that night with luggage and matching keys. One roll at DC 13 (any job below) buys time: {{\"Move-in is next week. It's in the paperwork.\"}} On a failure, give the money back or start at Suspicion 3.",
      "**They use what they've got.** They hold a real key to room 14C, and one of them has an Inquisitor's badge. If they say \"couldn't we sell this?\", the answer is yes.",
      "**Dreyvn Glass offers.** The realtor in the sash, from Zealow Realty (motto: \"We believe in homes. Do you?\"). He doesn't own the bunk either. {{\"I've got a sash. You've got a key, and a face nobody wants to sue. A third for me and I bring the clipboard.\"}}"
     ]
    },
    {
     "gm": "**14C first.** Until the party has dealt with the cleaners, anyone who opens 14C for a viewing finds Mr. Spotless painting the walls. After the fight it's \"recently renovated\". **Tonight:** the first selling day costs no time. A second one before the tug leaves puts **Strand's race +1**."
    },
    {
     "h": "A selling day (about 10 minutes at the table)"
    },
    {
     "p": "**One selling day per day in the story.** Each player picks a different job, says how they do it, and rolls once. **The DC is 12 + the Suspicion clock.**"
    },
    {
     "table": [
      [
       "Job",
       "What it is",
       "Roll"
      ],
      [
       "**Closer**",
       "Does the talking. \"I've got another couple coming at four.\"",
       "Deception, Persuasion or Performance"
      ],
      [
       "**Stager**",
       "Paints a window on the wall, forges the deeds, hides the bloodstain",
       "Sleight of Hand, Investigation or any tool"
      ],
      [
       "**Shill**",
       "Plays a rival buyer, or stands there until people feel hurried",
       "Intimidation or Athletics"
      ],
      [
       "**Lookout**",
       "Picks who gets in. On a success, swap one buyer you rolled for a new one",
       "Insight or Perception"
      ]
     ]
    },
    {
     "table": [
      [
       "Successes",
       "Buyers who pay",
       "Suspicion"
      ],
      [
       "2 or more",
       "Roll 3 buyers",
       "+1"
      ],
      [
       "1",
       "Roll 2 buyers",
       "+1"
      ],
      [
       "None",
       "Roll 1 buyer",
       "+2"
      ]
     ]
    },
    {
     "p": "Then roll **one Trouble**. A natural 20 makes one buyer pay double. **The badge** gives advantage on one roll a day and adds +1 Suspicion, because nobody forgets the day an Inquisitor sold them a flat."
    },
    {
     "h": "Suspicion (6 boxes)"
    },
    {
     "table": [
      [
       "Box",
       "What happens"
      ],
      [
       "**2**",
       "**Nessa Brill** catches somebody measuring her bunks. {{\"Are we subletting? Love that. There's a subletting fee.\"}} 100₮ per selling day, or the badge shuts her up for good."
      ],
      [
       "**4**",
       "**Big Sal Morrano** leans on the open-house sign. The Vells own the ground under the Row. {{\"Don Vell likes to see young people in property. Ten percent. Off the top, not the bottom.\"}} Paying is a warm way into **The sit-down** quest. Refusing is the other way in."
      ],
      [
       "**5**",
       "**Last chance.** Every buyer has been told the same move-in day: tomorrow. Say this out loud to the players."
      ],
      [
       "**6**",
       "**Move-in day.** See \"It blows up\" below."
      ]
     ]
    },
    {
     "p": "**To lower it:** give one buyer their money back (−1). Pin it on Dreyvn or Brennick Saul, Deception DC 15 (−2, works once). Stop selling for a week (−1)."
    },
    {
     "h": "Who's buying today (d12)"
    },
    {
     "ol": [
      "**Tam and Orsolya Finch**, first baby due any day. **120₮**, counted out in small coins. It's all of it. She's already sewn curtains, for the painted window.",
      "**Chadwin Kroll**, who sells a course on how to do this. **600₮**. {{\"I don't live in property, bro. I live in equity.\"}} Nobody will ever feel bad about Chadwin.",
      "**An Ork called Dreg** wants \"a summer 'ome\". **400₮**, mostly teeth. He doesn't fit in the bunk. {{\"S'alright. I'll make it bigger.\"}} He starts now.",
      "**Gunner Aldous Pruitt**, 84, with one lung and a medal. **200₮**, his pension. He only asks if it's quiet at night.",
      "**A Ledger House clerk** on his lunch break. **300₮**, and he wants the deed in triplicate. Sleight of Hand DC 13 or Suspicion +1.",
      "**The family of four from 14C.** They bought it from Brennick Saul on Tuesday. **0₮**. They have a deed too, and his is better printed.",
      "**Bexley Van Orme**, rich, nineteen, trying poverty for her followers. **500₮**. Her video brings one extra buyer next selling day, and Suspicion +1.",
      "**Six dockworkers sharing one bunk** in shifts. **360₮**, sixty each. They're polite, they're armed, and they all know where the party's ship is parked.",
      "**A smiling woman in grey** who wants all of Tier C. **1,000₮** in cash, no questions, no viewing. {{\"We're a very large family. We'll keep it to a hum.\"}} See the box below.",
      "**House Strand's surveyor**, buying up the row \"for the land\". **800₮**. Strand now thinks the party knows something about Flophouse Row, and he'll waste money finding out what.",
      "**A Zealow mystery shopper**, checking on agents. **250₮** in marked notes. Insight DC 14 spots him; otherwise Suspicion +1.",
      "**Nessa Brill.** She doesn't recognise her own building in the brochure. **350₮**. {{\"And is the landlord nice?\"}}"
     ]
    },
    {
     "p": "Rolled someone twice? They're back with a cousin who wants in, and they pay half as much again."
    },
    {
     "gm": "**The smiling woman is Hollow Choir.** Garrus or Antonio notice the three-note hum on Insight or Perception DC 13, after she pays. It's the best money on the list. If they keep it, the Choir has a whole tier on Flophouse Row from then on: the bunks fill up, everybody is lovely, and nobody sleeps. If they turn her down, she thanks them and asks Dreyvn instead."
    },
    {
     "h": "Trouble on the day (d8)"
    },
    {
     "ol": [
      "**Two buyers, one bunk.** They arrive together and compare deeds. Closer rolls again: a success starts a bidding war and the winner pays double. A failure loses both and adds Suspicion +1.",
      "**There's somebody asleep in it.** He's lived here nine years. The buyers think he comes with the bunk, and one of them likes him.",
      "**Brennick Saul is two rungs up**, jaw wired shut, selling the same bunk for less. Partner him, out-shout him, or throw him off the ladder. He'll thank you for the exposure.",
      "**The rent strikers** march in with signs: HOUSING IS FOR SLEEPING IN. Talk them down (Persuasion DC 13), or lose one buyer.",
      "**The bunk above lets go** of two hundred years of plumbing. Dex save DC 12, 2d6 bludgeoning, and it isn't water. {{\"So it has running water!\"}}",
      "**The Row hums.** Three notes, every bunk at once, in the middle of the viewing. A buyer asks if that's included.",
      "**Inspection.** A Claw Warden wants to see a selling permit. 50₮, or a forged one (Sleight of Hand DC 14).",
      "**A quiet day.** A widow asks, very politely, if they're the same company that sold her husband his place on the *Lament*."
     ]
    },
    {
     "h": "How it ends: four ways out"
    },
    {
     "ul": [
      "**Walk away** at 5 or lower. They keep it all. A week later the buyers have found each other, and the **Coffin Stack Homeowners' Association** meets every evening at the foot of the party's gangway.",
      "**Sell the whole thing to one rich idiot.** Chadwin, or Strand's surveyor. Three rolls at the usual DC: the pitch, the fake books, the handshake. Three successes pay **4,000₮**, two pay **2,500₮**, one pays **1,000₮**. None: go to Move-in day.",
      "**Make it real.** Nessa sells the lease on Tier B for **3,000₮**. The buyers get actual bunks, Flophouse Row loves them for life, and it becomes a side business (section 5).",
      "**Bet on the crash.** See \"The bubble\"."
     ]
    },
    {
     "h": "The bubble (from the third selling day)"
    },
    {
     "p": "The **Ledger House** notices everybody wants a bunk and starts lending people the deposit, at 229%. {{\"No job, no papers, no pulse, no problem. They're very safe. They're secured against bunks.\"}} says Stacy Hopkins. From now on **every buyer pays double**, because it isn't their money, and every selling day adds **one extra Suspicion**."
    },
    {
     "p": "The party are the only people on Footfall who know there are no bunks. At the **Git Cage** the bookie gives **5 to 1** against the Row going bust this week. She takes 500₮ at most, so it pays 2,500₮. Then somebody has to pop it: tell a buyer, tell the Vox, or just let the clock fill."
    },
    {
     "h": "It blows up: move-in day"
    },
    {
     "read": "**Read aloud:** There's a queue down Flophouse Row. It has suitcases. It has a cot, a potted fungus and a grandfather. Everyone in it is holding the same key, and everyone in it has just noticed."
    },
    {
     "ul": [
      "**Pay up.** Half of what they took ends it. Dreyvn is already gone. So is Dreyvn's third.",
      "**Blame someone.** Deception DC 16, with a real person to point at. The crowd goes and gets that person.",
      "**Run.** Three rolls each, DC 13, any skill that fits. Two successes and they're clear.",
      "**Fight.** Map **\"Flophouse Row (Vosk's flophouse & rooftops)\"**, then ⚔ Encounter → **\"Move-in day: the buyers\"**: two **Rioting Mobs**. A mob breaks at half health. These are people with suitcases, so say so."
     ]
    },
    {
     "p": "**Afterwards:** Footfall Heat +1. If the bubble was running, the Ledger House quietly adds **1,000₮** to the party's debt under \"market correction\"."
    },
    {
     "h": "If they leave it running while they're on the *Lament* (d6)"
    },
    {
     "ol": [
      "He sold it to nobody and ate the brochures' sandwich budget. **0₮**, and he'd like a word about expenses.",
      "Slow day. **150₮** for the party, and a chicken.",
      "Steady. **300₮** for the party. One buyer has already moved into the corridor.",
      "Steady. **300₮** for the party, and he's had business cards made with Antonio's face on them.",
      "A big day. **600₮** for the party. He sold the lobby. Nessa knows (Suspicion +1 more).",
      "A huge day. **800₮** for the party. He sold all of Tier C to a smiling woman in grey, and she says hello."
     ]
    },
    {
     "p": "Someone has to mind the open house. Dreyvn takes a third. Brennick takes a third and lies about the rest. Roll once when they're back on Footfall. Suspicion goes up by 1 whatever you roll."
    }
   ]
  },
  {
   "id": "hu-2-rules-for-any-scam-they-invent",
   "title": "2 · Rules for any scam they invent",
   "blocks": [
    {
     "p": "When a player says \"wait, could we make money off this?\", say yes and ask four things: **What are you selling? Who's buying? What does it cost you to look real? How do you get out?** Then pick a size and run days exactly like the deposit scam."
    },
    {
     "table": [
      [
       "Size",
       "Cost to start",
       "Each success pays",
       "Suspicion boxes",
       "Example"
      ],
      [
       "**Small**",
       "nothing",
       "100₮",
       "6",
       "Blessing bunks for coins"
      ],
      [
       "**Medium**",
       "200₮ in props",
       "300₮",
       "6",
       "Fake permits, a phantom charity"
      ],
      [
       "**Big**",
       "1,000₮ in props",
       "1,000₮",
       "4",
       "Selling shares in a wreck to rich people"
      ]
     ]
    },
    {
     "ul": [
      "**One day:** each player takes a different job and rolls once, DC 12 + Suspicion. Pay per success. Suspicion +1, or +2 if everybody fails. Then one Trouble.",
      "**A cousin can help.** One cousin gives one roll advantage and wants 10%. Captain Talia won't touch it, and wants it on record that she said so.",
      "**Halfway up the clock,** somebody important wants a cut. At the **second to last box**, tell the players it's their last chance to leave. When it's **full**, it blows up in public and Footfall Heat goes up by 1.",
      "**Two scams at once** at most, and one scam day per day in the story. That keeps it to ten minutes a session."
     ]
    },
    {
     "h": "Trouble for any scam (d10)"
    },
    {
     "ol": [
      "A buyer comes back happy. It worked. They want ten more, and it can't possibly have worked.",
      "Someone else is running the same scam across the street, better.",
      "A buyer who clearly can't afford it. Everybody at the table sees it.",
      "Brennick Saul would like to talk about a franchise.",
      "The Vells' collector is \"just looking\". He's looking at the cash box.",
      "A review. One star. It's long, it has drawings, and it's fair.",
      "A Claw Warden wants to buy one. As a customer. In uniform.",
      "The fake thing turns out to be real. One bottle, one blessing, one ticket.",
      "An old victim recognises a face. The disguise, the lie or the legs had better be good (DC 14).",
      "The person paying is humming."
     ]
    },
    {
     "h": "Who gets angry"
    },
    {
     "table": [
      [
       "If they cheat…",
       "…this comes back"
      ],
      [
       "Poor people",
       "Doors close. No free rumours, no hiding place, and a stranger spits in the soup."
      ],
      [
       "Rich people",
       "A **Bounty Hunter**, politely, in about a week."
      ],
      [
       "Anyone on the Spine without paying Don Vell",
       "Big Sal and two **Vell Family Soldiers**. First visit is a chat."
      ],
      [
       "The Ledger House",
       "It goes on the debt. With interest."
      ],
      [
       "Anyone, using the Inquisitor's badge",
       "Another story about \"Inquisitor Sopranius\" that a real one could hear."
      ]
     ]
    }
   ]
  },
  {
   "id": "hu-3-scams-that-grow-out-of-the-street-even",
   "title": "3 · Scams that grow out of the street events",
   "blocks": [
    {
     "p": "The street events pay once. If the players want to keep one going, it becomes one of these. All of them use the rules in section 2."
    },
    {
     "h": "The blessing racket (small)"
    },
    {
     "p": "**From:** Rent-a-Saint. Dobb Halloway comes with the halo, and wants half or a bigger halo. **The con:** sell blessings to one bunk, then un-blessings to the neighbour. {{\"Your neighbour's gone Premium. You're basically sleeping in his sin.\"}} **Jobs:** the saint (Performance or Religion), the miracle (Sleight of Hand, or a cantrip), the doubter who gets converted (Deception)."
    },
    {
     "ul": [
      "**The twist:** on the third day somebody's cough really does clear up. A queue forms, with real sick people in it.",
      "**How it ends:** Mother Sabine turns up. She isn't angry. She asks if they'd bring some of that money to the kitchen, because she's out of soup. Giving her half clears all Suspicion."
     ]
    },
    {
     "h": "Five-star reviews (small)"
    },
    {
     "p": "**From:** the SwiftGrot courier. Snib, the bored Gretchin who keeps the star ratings, will change any of them for snacks. **The con:** sell good reviews to shops, and bad ones about the shop next door. {{\"It'd be a shame if someone said your stew had a finger in it. Again.\"}} **Jobs:** the salesman (Persuasion or Intimidation), the writer (Performance or Investigation), the forty fake customers (Deception, or Florio, who does all forty voices and insults everyone in them)."
    },
    {
     "ul": [
      "**The bonus:** while it runs, the party pays 10% less in Spine shops. Everybody's frightened of them.",
      "**The twist:** Granny Ferris refuses to pay and gets better reviews every day. She writes them herself.",
      "**How it ends:** SwiftGrot suspends the account, and for a week everybody on Footfall can review the party. Read them out."
     ]
    },
    {
     "h": "The guard agency (medium)"
    },
    {
     "p": "**From:** the guard board. Foreman Holt Brasko charges 300₮ a man and pays the man 100₮. **The con:** do the same thing, one street over, with nicer hats. {{\"We're not an employer. We're a platform.\"}} **Jobs:** sales (Persuasion), training (Athletics or Intimidation), paperwork (Investigation or Deception)."
    },
    {
     "ul": [
      "**The bonus:** while it runs, two **Underhive Gangers** in matching hats will stand wherever the party likes. They stand. They don't fight unless they're hit.",
      "**The twist:** two customers hire the agency to guard themselves against each other. Both sides are the party's staff, and they carpool.",
      "**How it ends:** one of the guards gets killed on shift. His mother arrives for his wages. What they pay her decides whether the rest stay."
     ]
    },
    {
     "h": "Tenants' union dues (small)"
    },
    {
     "p": "**From:** the rent strike. **The con:** get in beside Odalys Krupp, who runs the strike and means every word. Run the union, collect the dues, and take Nessa's money to keep it quiet. {{\"Solidarity's five Thrones a week. Solidarity Plus is eight.\"}} **Jobs:** the speech (Performance or Persuasion), the collection (Intimidation or Insight), the deal with Nessa (Deception)."
    },
    {
     "ul": [
      "**The bonus:** forty tenants will hide them, lie for them, or fill a corridor. Once.",
      "**The twist:** the tenants start winning. Rent drops, they carry Antonio down the Row, and they elect him. He now has to go to meetings.",
      "**How it ends:** the Vells hear there's a union on their ground. Break it for 1,000₮ from Big Sal, or stand in front of it. Odalys will be stood there either way."
     ]
    },
    {
     "h": "The insider slate (big)"
    },
    {
     "p": "**From:** the stolen Ledger House price feed. **The con:** the slate shows prices ten minutes before the public board does. Buy what's about to go up. {{\"It's not cheating. It's reading quickly.\"}} The 1,000₮ start-up cost is the money they trade with, and they get it back if they stop in time. **Jobs:** the reader (Investigation or Insight), the buyer (Deception or Persuasion), the lookout (Perception or Stealth)."
    },
    {
     "ul": [
      "**The twist:** one line on tomorrow's board is their own debt, and somebody is buying it.",
      "**How it ends:** the feed starts lying. The Ledger House has noticed, and it's feeding the slate prices to see who jumps. An Insight success on the last day spots it."
     ]
    },
    {
     "h": "Whiplash claims (medium)"
    },
    {
     "p": "**From:** the Spine-Line tram. **The con:** fall over on the tram, scream, get paid. {{\"My neck. My back. My neck *and* my back.\"}} **Jobs:** the victim (Acrobatics or Performance), the witness (Deception), the doctor's note (Medicine or Sleight of Hand)."
    },
    {
     "ul": [
      "**The twist:** by the third day every passenger is a professional. The tram brakes gently and forty people hit the floor.",
      "**How it ends:** a real crash, with real injuries, and nobody comes, because everybody's heard that one before."
     ]
    },
    {
     "h": "Jailbroken arms (medium)"
    },
    {
     "p": "**From:** the dockers whose bionics stopped when their Omnissiah+ plan lapsed. **The con:** crack the lock, charge once, half what the tech-priests charge every month. It might be the most honest thing on this list. **Jobs:** the crack (any tool, or Arcana), the bedside manner (Persuasion or Medicine), the lookout (Perception)."
    },
    {
     "ul": [
      "**The bonus:** every docker on the Claw owes them one. Once a session, a crane, a crate or a crowd happens to be in the right place.",
      "**The twist:** an update goes out overnight. For one hour, every cracked arm on Footfall salutes.",
      "**How it ends:** a tech-priest arrives with a cease-and-desist and a very large wrench. Persuasion DC 15 and 500₮ makes the party an \"authorised repair partner\"."
     ]
    },
    {
     "h": "The talent agency (medium)"
    },
    {
     "p": "**From:** Jaxx Voltt, the arrested streamer. **The con:** manage him. Sell his apology, his comeback, his feud and his apology for the feud. {{\"There's no bad press, Jaxx. There's just you.\"}} **Jobs:** the agent (Persuasion or Intimidation), the stunt (Athletics, Acrobatics or Performance), keeping Jaxx quiet for ten minutes (Insight or Intimidation)."
    },
    {
     "ul": [
      "**The bonus:** one Vox a session reaches everybody on Footfall. They choose what it says. Jaxx reads it, badly.",
      "**The twist:** Jaxx goes live in the middle of one of their other scams. Suspicion +1 on that one.",
      "**How it ends:** a bigger agency poaches him. Or they sell him to it, for 800₮, and he cries on stream."
     ]
    }
   ]
  },
  {
   "id": "hu-4-five-more-ready-to-pitch",
   "title": "4 · Five more, ready to pitch",
   "blocks": [
    {
     "p": "Drop one when things go quiet, or keep them for when a player almost says it first."
    },
    {
     "h": "V-Marks 2: the comeback (big)"
    },
    {
     "p": "The *Lament* is dead, and its worthless money is suddenly \"vintage\". They hold a real V-Mark receipt and whatever they carried off the yacht. Launch it again, buy early, shout about it, sell first. {{\"It can't go to zero twice.\"}} **The twist:** Percival Strand (if he got off the yacht alive) puts in his uncle's money. **How it ends:** the Factor would like it back, and he sends a contract, not a killer. The contract is worse."
    },
    {
     "h": "Department of Inquisitorial Efficiency (medium)"
    },
    {
     "p": "Walk into a business with the badge, count things, look disappointed, leave with a \"compliance fee\". {{\"List five things you did for the Emperor last week.\"}} The badge gives advantage on every roll here, and Suspicion goes up **twice as fast**. **The twist:** one shopkeeper confesses to something real and terrible. **How it ends:** somebody asks, in writing, for the name of their supervising Inquisitor."
    },
    {
     "h": "Clarity Girl Summer (medium)"
    },
    {
     "p": "Sell grape cordial as a wellness tonic, then sell people the right to sell it. {{\"It's not a pyramid. It's a ziggurat.\"}} Every seller recruited adds 50₮ a day. **The twist:** Polly has bought two hundred bottles, and he's their top earner. **How it ends:** one crate really was Clarity. Six customers have stopped blinking."
    },
    {
     "h": "Pray for Rokky (small)"
    },
    {
     "p": "A collection tin for the family of the late Rokky Balgrot, held by the two people who poisoned him. {{\"He went out the way he lived. Suddenly.\"}} **The twist:** old Mikko puts in his last forty Thrones and wants to say a few words. **How it ends:** he works out who's holding the tin. If they gave him the money first, he never does."
    },
    {
     "h": "Dead Man's Premium (big)"
    },
    {
     "p": "Take out a St. Deductius policy on somebody who's already dead, then claim on it. Lord Crake is ideal: titled, unclaimed, and nobody's told the paperwork. {{\"The policyholder reports feeling much worse.\"}} The 1,000₮ start-up cost is the first premium. **The twist:** the hospital approves it, and sends a team to collect the patient. **How it ends:** they need a body by Thursday. A live one would do."
    }
   ]
  },
  {
   "id": "hu-5-side-businesses-the-honest-ish-money",
   "title": "5 · Side businesses (the honest-ish money)",
   "blocks": [
    {
     "p": "They pay once, then it pays them. **Roll one d6 per business at the start of each session.** Two businesses at most, or it stops being a side hustle. Each one is worth more for its perk than its money."
    },
    {
     "h": "This session's takings (d6)"
    },
    {
     "table": [
      [
       "d6",
       "Takings"
      ],
      [
       "1",
       "Nothing, and a problem. Fix it at the table, or pay a full session's takings to make it go away."
      ],
      [
       "2",
       "Half"
      ],
      [
       "3",
       "Half, and a rumour (press 🍺 Rumours)"
      ],
      [
       "4",
       "Full"
      ],
      [
       "5",
       "Full, and the perk works twice this session"
      ],
      [
       "6",
       "Double. Somebody noticed."
      ]
     ]
    },
    {
     "table": [
      [
       "Business",
       "Buy-in",
       "Full takings",
       "The perk",
       "The usual problem"
      ],
      [
       "**Tier B, the Coffin Stack** (from Nessa)",
       "3,000₮",
       "600₮",
       "A safe place to sleep or hide someone",
       "A tenant died. Nessa has a fee for that."
      ],
      [
       "**A quarter of the Gilded Grox** (from Ma Ketta, once she trusts them)",
       "5,000₮",
       "1,000₮",
       "One free rumour a session, and the back room",
       "Somebody bled on the floor, pet."
      ],
      [
       "**A SwiftGrot franchise**",
       "2,000₮",
       "400₮",
       "Get any small thing delivered anywhere on Footfall",
       "The grots have unionised. Or eaten the order. Or both."
      ],
      [
       "**A squig in the Pit** (from Grubnatz)",
       "1,500₮",
       "300₮",
       "Know tonight's odds before the bookie does",
       "It got out."
      ],
      [
       "**Imported amasec**, off the back of the ship",
       "2,000₮",
       "400₮",
       "A crate is a good bribe: advantage on one social roll",
       "The Wardens want to see the import stamp."
      ]
     ]
    },
    {
     "p": "**They already own one.** \"Two Handsome Young Entrepreneurs with Hogs (Two G's) LLC\" is on Stacy's list of collectors. It costs nothing, and it pays by the job."
    }
   ]
  },
  {
   "id": "hu-6-keeping-the-money-sane",
   "title": "6 · Keeping the money sane",
   "blocks": [
    {
     "ul": [
      "**Jobs should still win.** A good job pays 1,000₮ to 2,000₮ each per session. A scam day should pay a few hundred each, for ten minutes.",
      "**The deposit scam** brings in roughly 2,500₮ to 4,500₮ in total before cuts, over about three or four selling days. The debt is 40,000₮, so it helps and doesn't solve it.",
      "**If they get rich anyway,** let them. Then remember that Strand, Vell and the Ledger House can all read a room.",
      "**If a scam stops being funny,** blow it up. Move-in day is better than another rolling day."
     ]
    }
   ]
  }
 ]
};
