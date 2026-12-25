/* Avatar: Legends of Two Eras — Korra campaign story data. */
Object.assign(STORY, {
  "Welcome to Republic City": {
    k: "investigate", goal: "Follow the triad's trail through the city",
    beats: [
      { n: "Tenzin", t: "Republic City is not the South Pole. You cannot solve a food shortage by bending the harbour. Here, problems have paperwork." },
      { n: "Mako", t: "Triple Threat Triads are shaking down shops on the east side. The cops will not touch it. Something bigger is protecting them." },
      { n: "Korra", t: "I trained my whole life to be the Avatar. Nobody warned me that the hard part would be understanding what people actually need." }
    ],
    choice: { ask: "Tenzin folds his arms and waits.", o: [
      { t: "Then teach me what I am missing.", r: "Patience, Korra. Start by seeing the city as it is, not as a problem to punch.", e: "charge" },
      { t: "I will protect the shops myself.", r: "That is not an answer, it is a reflex. But protecting people is not wrong. Go. We will talk after.", e: "conviction" }
    ] },
    mid: { n: "Lin Beifong", t: "The Avatar, loose in my city. Try not to destroy a block. I have enough paperwork without you." },
    bossLine: { n: "Triad enforcer", t: "The Avatar. In our city. Boys, this is going to be a very good week." },
    rage: "Nobody pushes the Triple Threats around, not even a kid with glowing eyes.",
    echoes: [
      "A shopkeeper's memory: protection money, then a beating, then a police report nobody ever read.",
      "A triad ledger, half burned: Equalist supplies, paid in full, delivered to the docks.",
      "A child's memory of the first time they saw an airbender fly over the harbour, and how the whole street stopped to look."
    ],
    side: { n: "Street vendor", t: "Three crates of my noodles went missing when the triads came through. You look like someone who finds things. Or breaks things until they appear.", task: "Recover three crates of noodles", k: "collect", done: "You are a strange hero. I like you. First bowl is free, forever.", codex: { t: "Republic City", d: "A city of immigrants built on the promise that the four nations could share one skyline. The promise is still being argued about." } },
    codex: [
      { t: "Air Temple Island", d: "A quiet rock in a loud bay. Tenzin's family, a few acolytes, and the last airbending master in the world." },
      { t: "The United Republic", d: "A nation invented by Aang and Zuko, governed by a council of the four nations, and resented by nearly everyone for exactly that reason." }
    ]
  },

  "A city divided": {
    k: "hunt", goal: "Break the Equalist rally",
    beats: [
      { n: "Mako", t: "Pro-bending is the one place in this city where a firebender, a waterbender and an earthbender have to trust each other. That is why they hate us." },
      { n: "Bolin", t: "Also, we are extremely good. That probably does not help." },
      { n: "Korra", t: "Amon says bending is the problem. If he is lying, why do so many people believe him?" }
    ],
    choice: { ask: "The arena crowd is turning ugly.", o: [
      { t: "Get the crowd out first.", r: "Good. Bolin can take the tunnels. You and I make sure nobody follows them.", e: "heal" },
      { t: "We hold the ring.", r: "Then we fight like a team. No heroics, no solo runs. That is the whole point of this sport.", e: "charge" }
    ] },
    mid: { n: "Amon", t: "You bend because you were born lucky. I take that luck away. And the city cheers, Avatar. Listen to it." },
    bossLine: { n: "Equalist lieutenant", t: "The Avatar in the ring. The Equalists could not have planned a better symbol." },
    rage: "This city is done being ruled by people who were born with power.",
    side: { n: "Pro-bending fan", t: "My kids' championship pennants were trampled in the stampede. Three of them. They are not worth anything to anyone but them.", task: "Recover three championship pennants", k: "collect", done: "You are not what the papers say. The papers are wrong a lot.", codex: { t: "Pro-bending", d: "Three elements, three zones, one ring. The most popular sport in the United Republic, and its most honest politics." } },
    codex: [
      { t: "The Equalists", d: "A movement built on a real grievance: in a city of benders, non-benders had no leverage except numbers." },
      { t: "Team Avatar", d: "Korra, Mako and Bolin. A team that started as a sports arrangement and became something closer to family." }
    ]
  },

  "The voice of fear": {
    k: "duel", goal: "Face Amon at the waterfront",
    beats: [
      { n: "Tenzin", t: "Amon does not need to defeat you. He only needs the city to believe he can. Fear is his element, and he bends it better than you bend anything." },
      { n: "Mako", t: "He took people's bending and they just... accepted it. Stood there and let him. That is not a fight, Korra. That is something else." },
      { n: "Korra", t: "If he takes my bending, I am not the Avatar anymore. I do not know who I am without it." }
    ],
    choice: { ask: "The waterfront empties around you.", o: [
      { t: "I am more than my bending.", r: "Then say it like you believe it. Because he will hear the doubt if you do not.", e: "conviction" },
      { t: "Then I will make him come to me.", r: "Careful. He wants you angry. Angry people make the mistakes he needs.", e: "charge" }
    ] },
    mid: { n: "Amon", t: "I was not born with power. I took it, piece by piece, until I could stand in front of an Avatar and be unafraid." },
    bossLine: { n: "Amon", t: "The Avatar is a story people tell themselves so they do not have to be responsible. I am the end of that story." },
    rage: "You cannot stop an idea by bending at it, child.",
    side: { n: "Rally speaker", t: "Three of my neighbours were taken from the rally and nobody has seen them. Find them before the Equalists decide they are examples.", task: "Find three missing neighbours", k: "collect", done: "You are the first bender who ever came back for us. I will remember that. So will they.", codex: { t: "Amon", d: "A mask, a voice, and a promise. What the Equalists feared most was discovering how ordinary he really was." } },
    codex: [
      { t: "Bloodbending", d: "Bending the water inside a living body. A forbidden art, and the origin of everything Amon built." },
      { t: "Fear and the Avatar", d: "Korra's first great enemy taught her that the Avatar's power is not the point. Her choice is." }
    ]
  },

  "The southern lights": {
    k: "relics", goal: "Calm the wounded spirits",
    beats: [
      { n: "Tenzin", t: "The spirits are not attacking, Korra. They are reacting. Something is wrong with the balance of this place, and they feel it before we do." },
      { n: "Unalaq", t: "The South has forgotten the old ways. I have not. If you would listen to anyone, niece, listen to the spirits." },
      { n: "Korra", t: "My father does not trust him. My uncle says the spirits are angry because we stopped listening. I do not know which of them is lying." }
    ],
    choice: { ask: "The southern lights pulse overhead.", o: [
      { t: "Show me how to listen.", r: "Then open your spirit, not your fists. The old ways are not the past, Korra. They are a door.", e: "charge" },
      { t: "Answers first, trust later.", r: "Cautious. Good. Caution is a kind of respect, though not the kind he wants from you.", e: "conviction" }
    ] },
    mid: { n: "Angered guardian", t: "You walk into sacred places with boots on. You are all the same, in the end. You take." },
    bossLine: { n: "Angered guardian", t: "The light was ours before it was yours. Show me you can hold it without breaking it." },
    rage: "You cannot force balance. You can only stop fighting it.",
    side: { n: "Southern elder", t: "Three spirit-tokens were left at the old shrine before the war. Without them the elders cannot speak with the lights. Bring them back.", task: "Recover three spirit-tokens", k: "collect", done: "The lights have not answered since my mother was a girl. Perhaps tonight they will.", codex: { t: "The spirit portals", d: "Two gates at the poles, closed for ten thousand years, connecting the human world to the world of spirits." } },
    codex: [
      { t: "The Southern Water Tribe, rebuilt", d: "Oil, ships and ambition. The South Korra grew up in is not the South her father knew." },
      { t: "Unalaq", d: "Chief, uncle, spiritual guide. A man who believed the world should be ruled by the spirit and not the Avatar." }
    ]
  },

  "Between worlds": {
    k: "investigate", goal: "Walk the Spirit World and find the truth",
    beats: [
      { n: "Jinora", t: "The Spirit World answers what you bring into it. If you come in afraid, it will give you reasons to be. So, maybe, come in curious." },
      { n: "Tenzin", t: "Harmonic Convergence is coming. For ten thousand years the Avatar has kept the balance. This time, the balance is coming to us." },
      { n: "Korra", t: "I have been the Avatar my whole life and I have never once been inside the spirit world. What does that say about me?" }
    ],
    choice: { ask: "Jinora holds out her hand.", o: [
      { t: "Take her hand and listen.", r: "Good. Everything here feels what we bring. Slow down. A small light still shows the way.", e: "conviction" },
      { t: "I need to see this alone.", r: "Then look for the first Avatar. He was not born great either. He was born willing.", e: "charge" }
    ] },
    mid: { n: "Echo of Wan", t: "I was a thief who stole fire for people who had none. The spirit did not choose me because I was worthy. She chose me because I was willing." },
    bossLine: { n: "Dark spirit", t: "You carry a light that is older than your name. Put it down, and this world will be quiet at last." },
    rage: "Darkness is not the absence of light. It is what light leaves behind.",
    echoes: [
      "A memory of Wan: a boy on a wall, holding fire he was not supposed to have, for people who were not supposed to matter.",
      "A memory of Raava: a ribbon of light, circling a human who had no idea what he had agreed to.",
      "A memory of the first harmonic convergence: the sky opening, and two great spirits choosing a world to fight over."
    ],
    side: { n: "Spirit fox", t: "Three little lights fell out of the sky when the convergence stirred. They are frightened. Carry them to the tree and they will stop crying.", task: "Carry three frightened lights", k: "collect", done: "The fox licks your hand, which is either gratitude or a request for food. Possibly both.", codex: { t: "Wan and Raava", d: "The first Avatar was not a hero by birth. He became one by giving a spirit a reason to stay." } },
    codex: [
      { t: "Harmonic Convergence", d: "Every ten thousand years the spirit and human worlds align. The last one ended the Avatar cycle. The next one might begin it again." },
      { t: "The Tree of Time", d: "A tree older than nations, where the world's memory pools and a determined spirit can bend the energy of an era." }
    ]
  },

  "Harmonic convergence": {
    k: "duel", goal: "Stop Unalaq at the Tree of Time",
    beats: [
      { n: "Jinora", t: "Vaatu is free. The sky is tearing. Korra, whatever happens, the light does not disappear. It waits to be found again." },
      { n: "Tenzin", t: "A thousand generations of Avatars are with you. Not as power. As precedent. You are not the first to stand here." },
      { n: "Korra", t: "My uncle believes he is saving the world. That is the worst part. He is not lying to anyone but himself." }
    ],
    choice: { ask: "The convergence begins.", o: [
      { t: "I will fight him as myself.", r: "Then you have already won the part that matters. The rest is just bending.", e: "conviction" },
      { t: "Give me everything the past can give.", r: "Take it. All of it. And remember that it is not the past that ends this. It is you.", e: "charge" }
    ] },
    mid: { n: "Unalaq", t: "You defend a world that has already discarded you, niece. I am giving it something to believe in." },
    bossLine: { n: "Unalaq & Vaatu", t: "Ten thousand years of light ends tonight. The Avatar is a candle, and I am the wind." },
    rage: "Darkness does not need to win. It only needs to be equal.",
    side: { n: "White Lotus sentry", t: "Three of my order are trapped under the rubble at the north gate. They are old men, Avatar, and they are still trying to hold it.", task: "Rescue three White Lotus sentries", k: "collect", done: "The Lotus remembers its debts. Even the ones it never wanted to owe.", codex: { t: "Raava", d: "The spirit of light and peace. She does not give the Avatar power. She gives the Avatar a direction." } },
    codex: [
      { t: "The Dark Avatar", d: "Unalaq fused with Vaatu in the same way Wan fused with Raava. A mirror, and a warning." },
      { t: "The cycle broken", d: "Korra lost her connection to every past Avatar. The world kept spinning. She kept being the Avatar anyway." }
    ]
  },

  "Winds of change": {
    k: "hunt", goal: "Free the captured airbenders",
    beats: [
      { n: "Tenzin", t: "New airbenders. After a hundred and seventy years, the air is choosing people again. I have spent my whole life being the last one." },
      { n: "Kai", t: "They took us off the road and put us in a cage. I have been in worse. Not much worse, but worse." },
      { n: "Korra", t: "The Air Nation was a memory. Now it is a handful of frightened kids in a prison. That is not a memory. That is a rescue." }
    ],
    choice: { ask: "The airbenders look to you.", o: [
      { t: "You are not prisoners anymore.", r: "That is the first true thing anyone has said to us in weeks. Let us make it stay true.", e: "conviction" },
      { t: "Tenzin, get them out. I will hold the door.", r: "No. We do this the way airbenders should: together, and quickly.", e: "heal" }
    ] },
    mid: { n: "Zaheer", t: "You are collecting people, Avatar. I am collecting freedom. We are both building an army and only one of us admits it." },
    bossLine: { n: "Bandit leader", t: "The airbenders are merchandise, Avatar. Everything is, if you are honest about it." },
    rage: "Chaos is not the absence of order. It is what order was hiding.",
    side: { n: "New airbender", t: "Three of us left our things in the camp when they took us. My sister's necklace is in there. Please. It is all I have from home.", task: "Recover three airbender keepsakes", k: "collect", done: "I thought I was the only one who could do this. You have no idea how much less frightening the sky looks now.", codex: { t: "New Airbenders", d: "Harmonic Convergence gave the gift of air to people who had never asked for it. Most of them were ordinary." } },
    codex: [
      { t: "The Red Lotus", d: "Four anarchists who believed the Avatar was the world's oldest tyranny. They were patient, and they were very good." },
      { t: "Zaheer", d: "A scholar of Air Nomad philosophy who took its freedom and left out its mercy." }
    ]
  },

  "The metal clan": {
    k: "escort", goal: "Evacuate Zaofu's outer ring",
    beats: [
      { n: "Suyin", t: "Zaofu is the safest city in the world. That is what we tell the children. It is also what we tell ourselves, and tonight both are being tested." },
      { n: "Bolin", t: "Lavabending. I can make rock into lava. I do not know if that is a gift or a very specific nightmare." },
      { n: "Korra", t: "The Red Lotus is here for me. Everyone in this city is in danger because I came. So we get them out. All of them." }
    ],
    choice: { ask: "Alarms ring across the domes.", o: [
      { t: "Evacuate the outer ring now.", r: "Then I will open the petals. Korra, the people trust you. Give them somewhere to run to.", e: "heal" },
      { t: "We trap them between the domes.", r: "Aggressive. I like it. But if it goes wrong, it goes wrong on my city.", e: "charge" }
    ] },
    mid: { n: "Red Lotus infiltrator", t: "The metal clan builds walls and calls it peace. We are going to show the world how thin those walls are." },
    bossLine: { n: "Red Lotus infiltrator", t: "The Avatar walks into our trap and calls it a rescue. You are not the first to be this brave, and you will not be the last to be this wrong." },
    rage: "The Red Lotus does not retreat. It relocates.",
    side: { n: "Zaofu guard", t: "Three families are still in the lower terraces. I cannot leave my post. You are faster than I am, and considerably more frightening.", task: "Escort three families from the terraces", k: "collect", done: "You are not what the Earth Queen's papers say about you. That is a compliment.", codex: { t: "Zaofu", d: "A city of metal domes and artists, built by Suyin Beifong as a bet that people could be trusted." } },
    codex: [
      { t: "Lavabending", d: "Earthbending taken to its hottest extreme. Bolin discovered it by accident, which is how most important things are discovered." },
      { t: "The Beifong sisters", d: "Lin enforces the law. Suyin builds alternatives to it. Both of them are their mother's daughters." }
    ]
  },

  "Venom of the Red Lotus": {
    k: "siege", goal: "Hold the temple against the Red Lotus",
    beats: [
      { n: "Jinora", t: "They are coming up the cliff. Korra, the airbenders are not fighters. We are going to have to be something else." },
      { n: "Tenzin", t: "The Air Nation was wiped out once because it believed the world would leave it alone. We will not make that mistake twice." },
      { n: "Korra", t: "Zaheer wants me. If I give myself up, the children live. Do not tell me that is a bad trade, because I have already made it." }
    ],
    choice: { ask: "The Red Lotus reaches the temple steps.", o: [
      { t: "Hold the temple. All of us.", r: "Then let us be the wall. You take Zaheer. We will make sure he comes alone.", e: "charge" },
      { t: "Get the airbenders to the gliders.", r: "They will not leave you. ...I will make them. Go.", e: "heal" }
    ] },
    mid: { n: "Zaheer", t: "I have waited thirteen years for this conversation. You are not a person to me, Avatar. You are a system that needs to end." },
    bossLine: { n: "Zaheer", t: "Let go your earthly tether. Enter the void. Empty, and become wind." },
    rage: "I have already killed an Avatar. You are only the next draft of a bad idea.",
    side: { n: "Air acolyte", t: "Three of the youngest are still in the dormitory. They will not come when I call. They are frightened of the sky, and now the sky is full of enemies.", task: "Carry three children to safety", k: "collect", done: "You carried them like one of ours. The Air Nation will not forget it.", codex: { t: "The poison", d: "A metallic compound forced into the Avatar's body to force the Avatar State, then end it. It nearly worked." } },
    codex: [
      { t: "Flight", d: "The old airbending masters said true flight required letting go of everything you love. Zaheer finally managed it, and it cost him everything." },
      { t: "The new Air Nation", d: "Built in a single night, by children and acolytes and one Avatar who refused to let a temple fall." }
    ]
  },

  "Korra alone": {
    k: "investigate", goal: "Face what the swamp remembers",
    beats: [
      { n: "Toph", t: "You have been walking around with a rock in your boot for three years and calling it recovery. Sit down. Take the boot off." },
      { n: "Katara", t: "You do not have to be the Avatar today, Korra. You can just be tired. I have watched a lot of people forget that." },
      { n: "Korra", t: "Everyone needs me to be the Avatar again. I do not know if I can, and I do not know who I am if I cannot." }
    ],
    choice: { ask: "Toph waits, unimpressed.", o: [
      { t: "Help me feel where I am now.", r: "Finally. Not where you were. Not where you should be. Here. That is the only place bending has ever worked from.", e: "heal" },
      { t: "I want to fight what happened.", r: "Good. It is in the swamp. It has been waiting for you, and it is not impressed either.", e: "charge" }
    ] },
    mid: { n: "Echo of fear", t: "You are not the Avatar. You are the leftovers. The world moved on and left a girl in a wheelchair holding a title." },
    bossLine: { n: "Echo of fear", t: "Three years, and you came back to fight yourself in a swamp. How very Avatar of you." },
    rage: "You cannot hit what you refuse to look at.",
    echoes: [
      "A memory of the poison: not pain, but absence, like the world switching off one colour at a time.",
      "A memory of Asami's voice, patient, reading engineering notes beside a bed for months.",
      "A memory of a spirit vine glowing in the dark, and a girl deciding, very slowly, that she wanted to see it again."
    ],
    side: { n: "Swamp dweller", t: "Three of my boat's lanterns went out into the water. The swamp does not give things back. It is not unkind. It is just very large.", task: "Recover three lost lanterns", k: "collect", done: "The swamp likes you. That is rare. It usually eats the people it likes.", codex: { t: "The Foggy Swamp", d: "A place where time and memory pool like water. Benders there read the world through roots and vines." } },
    codex: [
      { t: "Korra's recovery", d: "Three years of pain, fear and small steps. Not a heroic montage, but the actual price of surviving." },
      { t: "The swamp's memory", d: "The swamp shows what is, not what you wish. It is the least polite form of wisdom in the world." }
    ]
  },

  "The price of order": {
    k: "siege", goal: "Hold the Zaofu line",
    beats: [
      { n: "Suyin", t: "Kuvira was my student. She was the best of us. Then she decided that being right was the same as being allowed." },
      { n: "Opal", t: "She is taking the city piece by piece and calling it reunification. And people are cheering, Korra. That is the part I cannot forgive." },
      { n: "Korra", t: "I have fought people who hated me. Kuvira does not hate me. She thinks I am obsolete. That is worse." }
    ],
    choice: { ask: "The Earth Empire's line advances.", o: [
      { t: "Hold this line. No retreat.", r: "Then we hold it together. Zaofu has never lost a wall, and I am not starting today.", e: "charge" },
      { t: "Get the civilians behind the domes.", r: "You are learning. A city is not its walls. It is who is standing behind them.", e: "heal" }
    ] },
    mid: { n: "Kuvira", t: "You had three years to fix the Earth Kingdom. I had three years and did it. Tell me again which of us is the Avatar." },
    bossLine: { n: "Earth Empire commander", t: "The Great Uniter sends her regards. She also sends a hundred tons of metal. I am the polite part." },
    rage: "Order is a kindness. You have simply never had to provide it.",
    side: { n: "Zaofu evacuee", t: "Three of my neighbours are refusing to leave. They think surrender will be gentler. It will not. Talk to them. Or carry them. I am not fussy.", task: "Bring three stubborn neighbours in", k: "collect", done: "You carried my neighbour. She is heavier than she looks and she will complain about it for a year. Thank you.", codex: { t: "Kuvira", d: "The Great Uniter. A gifted metalbender who decided the Earth Kingdom needed a ruler more than it needed a choice." } },
    codex: [
      { t: "The Earth Empire", d: "Order imposed by rail, re-education and a standing army. Efficient, and almost entirely without consent." },
      { t: "Zaofu's refusal", d: "The metal clan's last stand was not a battle it expected to win. It was a statement about what a city is for." }
    ]
  },

  "The last stand": {
    k: "duel", goal: "Stop the spirit-vine weapon",
    beats: [
      { n: "Mako", t: "That thing is a cannon the size of a building, and it is aimed at the one district we have not evacuated. We buy time. You end it." },
      { n: "Asami", t: "The vines are feeding it. If we cut the roots, the charge collapses. I can do that. I need someone to keep the sky off me." },
      { n: "Korra", t: "Four years ago I would have punched it. Now I know exactly what it costs to stop something like this. And I am going to do it anyway." }
    ],
    choice: { ask: "The weapon charges above the city.", o: [
      { t: "I will reach Kuvira.", r: "Then go. We will hold the district. There are still people in those streets and we are not leaving them.", e: "conviction" },
      { t: "Cut the roots first. Together.", r: "Then we do it your way. Engineering and bending, one more time.", e: "charge" }
    ] },
    mid: { n: "Kuvira", t: "I built an empire to protect my people from chaos. You are the chaos, Avatar. You always have been." },
    bossLine: { n: "Kuvira", t: "You could have ruled. You could have fixed everything. Instead you came here to stop the only person who was willing to." },
    rage: "I will not let this city fall apart because you cannot make a decision.",
    side: { n: "City medic", t: "Three of my patients are still in the lower ward and the evacuation missed them. I cannot carry them alone. I am not built for it.", task: "Carry three patients to the shelters", k: "collect", done: "You are the Avatar. I have met three of you now, in a way. None of you were what the stories promised. All of you showed up.", codex: { t: "The spirit portal", d: "A new gate between worlds, torn open where a weapon fired and an Avatar chose mercy." } },
    codex: [
      { t: "The spirit-vine weapon", d: "Kuvira's answer to a world that would not obey: a cannon powered by the energy of the spirit wilds." },
      { t: "A new balance", d: "Korra did not restore the old world. She opened a door and walked through it, which is the closest thing to balance the Avatar has ever managed." }
    ]
  }
});
