/* Avatar: Legends of Two Eras — Aang campaign story data.
   Every chapter now carries its own scenes, a choice, a mid-mission beat,
   an optional side favor and lore entries for the journal. */
var STORY = {
  "The boy in the iceberg": {
    k: "relics", goal: "Turn back the raid on the village",
    beats: [
      { n: "Katara", t: "The raiders came out of the fog before dawn. Sokka is holding the wall with three boys and a boomerang, and he will not admit that he needs help." },
      { n: "Sokka", t: "I heard that. The Fire Nation marked the ridge with three signal banners. Take out the soldiers beside them and no ship answers their call." },
      { n: "Aang", t: "A hundred years ago I ran from this. I am not running now. But I have never truly fought anyone before." }
    ],
    choice: { ask: "Katara waits for your word.", o: [
      { t: "Meet them at the ridge.", r: "Then we go together. Stay moving, and do not let them circle you.", e: "conviction" },
      { t: "Get the families into the tunnels first.", r: "Good. Sokka can lead them. Aang, thank you for thinking of them before the fight.", e: "heal" }
    ] },
    mid: { n: "Zuko", t: "The tracers led me here. An Air Nomad, in the South, after a hundred years of nothing. My father will have his prize." },
    bossLine: { n: "Zuko", t: "Stand aside. The Avatar is mine." },
    rage: "I did not come this far to lose to a child.",
    side: { n: "Kanna", t: "Three charms of my mother were scattered when the raiders searched the huts. Bring them home and I will tell you what the South still remembers.", task: "Recover three heirloom charms", k: "collect", done: "You carry more than bending, child. You carry the memory of a people.", codex: { t: "Gran-Gran's charms", d: "Whalebone and blue glass, worn by the women of the Southern Water Tribe before the raids began." } },
    codex: [
      { t: "The Southern Water Tribe", d: "A scattered people of ice, whale-song and stubborn hope. A century of raids has taken their benders, but not their memory of them." },
      { t: "The Hundred Year War", d: "Sozin's comet gave the Fire Nation one night of terrible power. The war that followed outlived the man who began it." }
    ]
  },

  "The waterbending scroll": {
    k: "hunt", goal: "Clear the river shrine of pirates",
    beats: [
      { n: "Katara", t: "A scroll of waterbending forms, stolen by river pirates. I know it is not the North Pole. But it is a beginning, and I am tired of beginning with nothing." },
      { n: "Sokka", t: "Also, the pirates took our supplies. Mostly my supplies. I am choosing to be calm about this." },
      { n: "Aang", t: "Katara, you already move like water. The scroll will only teach you the shapes you have been finding by yourself." }
    ],
    choice: { ask: "Katara grips the stolen scroll case.", o: [
      { t: "We take the shrine back together.", r: "Together. And when we are done, we practice until the river itself answers us.", e: "charge" },
      { t: "Let me draw them out first.", r: "Careful, Aang. I would rather have you alive than impressive.", e: "heal" }
    ] },
    mid: { n: "Pirate captain", t: "That scroll is worth more than your whole village of tents. You want it? Come and count the cost." },
    bossLine: { n: "Pursuing captain", t: "The Fire Nation pays well for stray benders. Stand still and this ends quickly." },
    rage: "Every coin on this river has my name on it.",
    side: { n: "River trader", t: "A crate of my cargo washed into the reeds when the fight started. Three jars of seal-oil, that is all I ask. My family eats because of them.", task: "Recover three lost cargo jars", k: "collect", done: "Bless the water and the hands that carry it. Take this, and travel safe.", codex: { t: "River trade", d: "Before the war, Earth Kingdom rivers carried grain, silk and news between villages. Now they carry soldiers and whoever is quick enough to avoid them." } },
    codex: [
      { t: "The waterbending scroll", d: "Forms copied by hand and sold along the river. A teacher's memory, written down so it cannot be confiscated with the teacher." },
      { t: "Pirates of the Earth Kingdom rivers", d: "Opportunists who learned that a war makes every road a toll road. They answer to no flag, only to profit." }
    ]
  },

  "Siege of the North": {
    k: "siege", goal: "Hold the Spirit Oasis until the moon rises",
    beats: [
      { n: "Yue", t: "My father has ordered the canals sealed. It will not be enough. Zhao's ships are already inside the ice shelf, and something in the city feels wrong tonight." },
      { n: "Master Pakku", t: "You want to protect the oasis, boy? Then stop apologising for your power. Water does not ask permission to move." },
      { n: "Aang", t: "The Moon Spirit is in danger. I can feel her, like a held breath. If she dies, every waterbender in the world feels it." }
    ],
    choice: { ask: "Yue looks toward the Spirit Oasis.", o: [
      { t: "I will hold the oasis myself.", r: "Then I will stand with you. My city has forgotten how to be brave. Let us remind it.", e: "conviction" },
      { t: "Get the healers out first.", r: "Yes. No more names on the wall tonight. Go, and I will bring them.", e: "heal" }
    ] },
    mid: { n: "Admiral Zhao", t: "The Moon has ruled the tides long enough. Tonight I will teach the water tribes what happens to those who pray to the sky." },
    bossLine: { n: "Admiral Zhao", t: "You are a hundred years late, Avatar. The world has already chosen its winner." },
    rage: "I will not be remembered as the man who hesitated.",
    side: { n: "Healer Yagoda", t: "Three of my students ran toward the canals when the horns sounded. Find them before the ice does, and I will teach you what healing water remembers.", task: "Find three missing healers", k: "collect", done: "The water remembers every hand that touched it kindly. You have a healer's instinct, strange as that sounds for an Air Nomad.", codex: { t: "The Spirit Oasis", d: "A pool of living water at the top of the world, where the Moon and Ocean spirits circle one another as two fish." } },
    codex: [
      { t: "The Moon Spirit", d: "Tui, who pushes and pulls the tides, and whose mortal form was given to the world by a desperate princess." },
      { t: "The Northern Water Tribe", d: "A fortress of carved ice that has never fallen. Its strength is discipline, and its weakness is the belief that walls are enough." }
    ]
  },

  "A lesson in patience": {
    k: "investigate", goal: "Learn what Omashu is hiding",
    beats: [
      { n: "King Bumi", t: "AANG! You are taller. Or the world is shorter. Either way, welcome to Omashu, currently accepting occupants, Fire Nation preferred, unfortunately." },
      { n: "Aang", t: "You could flatten this entire garrison. Why are you sitting in a cage eating rock candy?" },
      { n: "Katara", t: "Because he is waiting for the right moment. And because he is Bumi. Aang, the people here need a road out more than they need a battle." }
    ],
    choice: { ask: "Bumi grins and says nothing at all.", o: [
      { t: "Then we make the moment ourselves.", r: "Neutral jing, boy! Wait for the opening. But also, and I cannot stress this enough, hit it very hard.", e: "charge" },
      { t: "First, the civilians.", r: "Ha! You listened. The mountain does not move for the impatient. Go on, then. I will be here. Being patient.", e: "heal" }
    ] },
    mid: { n: "Occupation captain", t: "The old king is a relic. The city belongs to the Fire Nation now, and relics belong in boxes." },
    bossLine: { n: "Occupation captain", t: "You are the Avatar? I expected someone taller. And less bald." },
    rage: "The Fire Lord does not pay me to lose to children.",
    echoes: [
      "A memory of Omashu before the war: markets open past midnight, and the delivery chutes singing all night.",
      "Bumi's voice, younger: The mountain is not in your way. The mountain is the way. Stop pushing and start listening.",
      "A soldier's memory of the day the gates opened without a fight, because a king decided the city was worth more than his pride."
    ],
    side: { n: "Merchant Tu", t: "My stall was crushed when the chutes collapsed. Three jars of my best pigment are still under the rubble. Bring them up and I will paint something worth remembering.", task: "Recover three jars of pigment", k: "collect", done: "Green and gold. The colours of a city that is still here. Paint the walls with them, stranger.", codex: { t: "Omashu", d: "A city built into a mountain, connected by stone chutes and stubbornness. Its king is older than most of its walls." } },
    codex: [
      { t: "Neutral jing", d: "The third of the earthbending jings: to do nothing, deliberately, until doing something is unstoppable." },
      { t: "The Earth Kingdom", d: "Vast, decentralised, and held together by walls, kings and the belief that the ground itself is on their side." }
    ]
  },

  "The blind bandit": {
    k: "hunt", goal: "Survive the Earth Rumble",
    beats: [
      { n: "Toph", t: "So you are the famous Avatar. You fight like someone apologising to the floor. Relax. The floor has heard worse." },
      { n: "Aang", t: "I need a teacher who can actually teach me earthbending." },
      { n: "Sokka", t: "She is twelve, blind, and just threw a man the size of a house. I have decided she is the most reasonable person in this canyon." }
    ],
    choice: { ask: "Toph cracks her knuckles.", o: [
      { t: "Teach me to stand my ground.", r: "Finally, someone who asks for the hard thing first. Stand here. Do not move. Feel me coming before you see me.", e: "conviction" },
      { t: "Let us clear the arena first.", r: "Aw, you are worried about the crowd. Fine. But you are not getting out of the lesson.", e: "heal" }
    ] },
    mid: { n: "Earth Rumble champion", t: "The Blind Bandit does not lose in my arena. And neither does her little bald friend." },
    bossLine: { n: "Earth Rumble champion", t: "You want the belt? Come and take it out of the rock." },
    rage: "Nobody upstages me in my own ring!",
    side: { n: "Rumble promoter", t: "Three of my prize belts went missing in the commotion. They are worth more than the fighters, honestly. Fetch them and I will make it worth your while.", task: "Recover three champion belts", k: "collect", done: "Pleasure doing business. Tell the Blind Bandit she still owes me a rematch.", codex: { t: "Earth Rumble", d: "Underground earthbending bouts where the rules are simple: stay standing, and do not lose the crowd." } },
    codex: [
      { t: "Seismic sense", d: "Earthbenders who listen through their feet can feel a heartbeat across a courtyard. Blindness becomes a different kind of sight." },
      { t: "Gaoling", d: "A wealthy Earth Kingdom town of stone terraces, where the most powerful bender in the region is kept indoors and called delicate." }
    ]
  },

  "The crossroads": {
    k: "escort", goal: "Get the refugees out of Ba Sing Se",
    beats: [
      { n: "Katara", t: "The Dai Li are sealing the lower ring. Families are being told to stay calm while the gates lock behind them. We are not leaving them." },
      { n: "Sokka", t: "There is a service tunnel to the monorail. Narrow, no cover, and probably guarded. I have had worse plans. Not many, but some." },
      { n: "Aang", t: "Something is wrong with the whole city. It is like everyone forgot how to be angry." }
    ],
    choice: { ask: "The first families gather behind you.", o: [
      { t: "We move now, before the gates close.", r: "Then I will take the front. Keep them together, Aang. Fear makes people run in the wrong direction.", e: "charge" },
      { t: "Sokka leads. I hold the rear.", r: "Good. I will keep them moving. Just do not get clever back there.", e: "conviction" }
    ] },
    mid: { n: "Long Feng", t: "There is no war in Ba Sing Se. There is only order, and those who would disturb it. You are disturbing it." },
    bossLine: { n: "Azula", t: "The Avatar, the traitor prince, and a city full of people who will not remember tomorrow. How perfectly tidy." },
    rage: "You are all so certain you are the good ones. It is almost charming.",
    side: { n: "Dai Li clerk", t: "I have spent thirty years filing the truth where no one could find it. Three files matter. Take them, and let someone read them.", task: "Recover three sealed Dai Li files", k: "collect", done: "I will probably be arrested. It is fine. It is the first honest thing I have done in decades.", codex: { t: "The Dai Li", d: "The Earth King's secret police, founded to protect tradition and long since devoted to protecting themselves." } },
    codex: [
      { t: "Ba Sing Se", d: "The Impenetrable City. Seven rings, two walls, and a century of war kept politely outside the conversation." },
      { t: "The fall of Ba Sing Se", d: "A city does not fall only when walls break. Sometimes it falls when its defenders decide the truth is more dangerous than the enemy." }
    ]
  },

  "The day of black sun": {
    k: "siege", goal: "Hold the palace gate until the eclipse",
    beats: [
      { n: "Sokka", t: "Eight minutes. That is all the eclipse gives us. Eight minutes with no firebending in the whole world, and we are spending them on a door." },
      { n: "Toph", t: "It is a very big door. And there are a lot of people behind us who cannot bend at all." },
      { n: "Aang", t: "If we hold this gate, the invasion has a chance. If we lose it, everyone who came here with us is trapped in the capital." }
    ],
    choice: { ask: "The eclipse darkens the sky.", o: [
      { t: "Nobody gets through this gate.", r: "Then plant your feet, Twinkle Toes. The ground is on our side for once.", e: "conviction" },
      { t: "Fall back to the courtyard if it breaks.", r: "Smart. A gate is a tool, not a religion. I will cover the retreat.", e: "heal" }
    ] },
    mid: { n: "Fire Nation commander", t: "The Fire Lord is not here. He knew you were coming. You have spent your one advantage on an empty palace." },
    bossLine: { n: "Palace commander", t: "Eight minutes without fire, and still you cannot reach the throne. What did you expect to find here?" },
    rage: "The comet is coming. You are only postponing the inevitable.",
    side: { n: "Invasion soldier", t: "My brother was in the first wave. Three of his company's tokens were left at the staging point. If they are dead, I want something to send home.", task: "Recover three company tokens", k: "collect", done: "Thank you. When this is over I am going to plant a field and never pick up a spear again.", codex: { t: "The Day of Black Sun", d: "A solar eclipse removes firebending for eight minutes. The invasion planned an entire war around those eight minutes." } },
    codex: [
      { t: "The invasion plan", d: "Ships, submarines and a coalition of the willing. The plan was sound. The assumption that the Fire Lord would be surprised was not." },
      { t: "The Western Air Temple", d: "A temple built upside down beneath a cliff, empty for a century, and for a little while a refuge." }
    ]
  },

  "A different kind of fire": {
    k: "investigate", goal: "Uncover the assassin's approach",
    beats: [
      { n: "Zuko", t: "I know what I did. I am not asking you to forget it. I am asking you to let me teach you what fire actually is, before it kills you." },
      { n: "Katara", t: "He hunted us across the world, Aang. I can forgive a great deal. I am still deciding about this." },
      { n: "Aang", t: "I do not want to become someone who hurts people. If Zuko can change, then maybe fire is not only what I was afraid of." }
    ],
    choice: { ask: "Zuko waits, openly, for an answer.", o: [
      { t: "Teach me. I will listen.", r: "Then start with the breath, not the flame. Fire is not anger. Anger is just the loudest thing it can do.", e: "charge" },
      { t: "Help me protect the temple first.", r: "Fair. Trust is earned in actions, not speeches. Show me where the walls are weakest.", e: "conviction" }
    ] },
    mid: { n: "Combustion assassin", t: "The Fire Lord sends his regards. He also sends me. I am the more persuasive of the two." },
    bossLine: { n: "Combustion assassin", t: "A temple full of children and a traitor prince. This will take one breath." },
    rage: "I do not need to hit you. I only need to hit the mountain you are standing on.",
    echoes: [
      "A memory of the temple at its height: young airbenders racing down the cliff on gliders, laughing at gravity.",
      "Zuko's memory of a dragon's fire, warm and alive, nothing like the fire he was taught to throw.",
      "A monk's memory: Fire is the element of power. Air is the element of freedom. Neither is an enemy of the other."
    ],
    side: { n: "Temple spirit", t: "Three stones of the old temple fell when the assassin struck. Set them where they belong, and the wind will remember how to move here.", task: "Return three fallen temple stones", k: "collect", done: "The wind thanks you. So, quietly, do the dead.", codex: { t: "The Dancing Dragon", d: "An ancient firebending form taught by the dragons themselves: fire as energy, as life, as an extension of breath." } },
    codex: [
      { t: "Fire is life", d: "The Sun Warriors understood what the Fire Nation forgot: destruction is only one of fire's moods." },
      { t: "Combustion bending", d: "A forbidden discipline that focuses fire through the forehead into a single, shattering line." }
    ]
  },

  "Sozin’s comet": {
    k: "duel", goal: "Face the Fire Lord beneath the comet",
    beats: [
      { n: "Zuko", t: "You will not win by being stronger than him. You will win by being what he cannot understand: someone who does not want to rule." },
      { n: "Katara", t: "Whatever you decide in there, decide it as yourself. Not as the Avatar. Not as the last Air Nomad. As Aang." },
      { n: "Aang", t: "Everyone I love is fighting because of me. And I still do not know if I can take a life to end this." }
    ],
    choice: { ask: "The comet burns above the forest.", o: [
      { t: "I will end this without becoming him.", r: "Then we will hold the rest of the world while you find the way. Go.", e: "conviction" },
      { t: "Give me strength for what comes.", r: "You already have it. We have watched you carry it since the iceberg.", e: "charge" }
    ] },
    mid: { n: "Fire Lord Ozai", t: "You kneel before the comet like a child before a storm. I am the storm, boy. I am the fire that ends the world." },
    bossLine: { n: "Fire Lord Ozai", t: "The last Air Nomad. The last Avatar. How convenient that you arrived to watch everything end." },
    rage: "I am the Phoenix King. I do not lose. I burn what refuses to kneel.",
    side: { n: "Lion Turtle", t: "Carry three pieces of the old world to the edge of the water, little one: a leaf, a stone, a coal. Then you will understand what you are asked to protect.", task: "Gather the three remnants", k: "collect", done: "Power is not the same as balance. You have carried both. Choose which one to become.", codex: { t: "Energybending", d: "The oldest bending: reaching into another's spirit and changing it without breaking the body." } },
    codex: [
      { t: "Sozin's comet", d: "A comet that returns once a century and multiplies firebending beyond any natural limit. A weapon that arrives on a schedule." },
      { t: "The end of the war", d: "The Fire Lord was defeated, not killed. The world did not become simple. It became possible." }
    ]
  },

  "After the silence": {
    k: "relics", goal: "Reopen the supply road",
    beats: [
      { n: "Katara", t: "The war ended in a day. Rebuilding is taking years. Nobody sings about grain shipments, but grain is what keeps a peace alive." },
      { n: "Sokka", t: "An original adventure, this one. No prophecies, no comet. Just a bridge, a road, and someone stealing the bridge." },
      { n: "Aang", t: "For a hundred years I was the only thing standing between the world and the Fire Nation. Now the world has to stand up by itself. I am still learning how to help without ruling." }
    ],
    choice: { ask: "The village headman asks what you need.", o: [
      { t: "Tell me who is still afraid of whom.", r: "Honest question. Half of them think the other half burned their farms. It was soldiers, not neighbours.", e: "conviction" },
      { t: "Point me at the blocked road.", r: "Straight to work. I like an Avatar who carries a shovel.", e: "charge" }
    ] },
    mid: { n: "Renegade captain", t: "Peace? Peace is what they call it while the rest of us starve with our swords still sharp." },
    bossLine: { n: "Renegade captain", t: "You ended a war and thought that was the end of it. Nobody told you the war was also our job." },
    rage: "I was somebody when there was a war. What am I now?",
    side: { n: "Village elder", t: "Three families lost their grain markers in the last raid. Without them, the fields cannot be divided fairly. Find the markers and we avoid a fight we cannot afford.", task: "Recover three land markers", k: "collect", done: "Fair ground. That is the whole of it. Thank you, Avatar.", codex: { t: "Original epilogue", d: "Avatar Legacy is an original, non-canonical chapter. It imagines the quieter work that follows a great victory." } },
    codex: [
      { t: "Rebuilding the Four Nations", d: "Roads, grain, treaty lines and the slow habit of trusting a neighbour who once wore a different uniform." },
      { t: "The Avatar after victory", d: "Aang discovered that ending a war is a single act, while keeping peace is a daily practice." }
    ]
  },

  "Bridges between nations": {
    k: "escort", goal: "Bring the workers across the gorge",
    beats: [
      { n: "Sokka", t: "A bridge between the Earth Kingdom and the Fire Nation colonies. Trade instead of armies. Also, and this is important, my design. I call it the Very Long Thing." },
      { n: "Toph", t: "The foundations are solid. The people walking on it are the problem. Half of them think this whole thing is a trick." },
      { n: "Aang", t: "Then let them walk it. A bridge is an argument you can stand on." }
    ],
    choice: { ask: "The first workers gather at the gorge edge.", o: [
      { t: "We walk first, together.", r: "If the Avatar walks it, nobody gets to call it a trap. Nice. Terrifying, but nice.", e: "conviction" },
      { t: "Toph checks the span, then we move.", r: "Give me a minute. If this thing so much as sighs, I will hear it.", e: "heal" }
    ] },
    mid: { n: "Arms smuggler", t: "A bridge is just a road for armies with better manners. I am simply here to remind everyone what roads are really for." },
    bossLine: { n: "Arms smuggler", t: "You want a new world? New worlds are expensive. Somebody has to pay for them." },
    rage: "Peace is bad for business, and I am a businessman.",
    side: { n: "Mason Wei", t: "Three cornerstones were cut for this bridge, and each carries the name of a nation. Without them it is only stone. Fetch them.", task: "Recover three national cornerstones", k: "collect", done: "Four nations, one foundation. I have built a great many things, but never that.", codex: { t: "The Harmony Bridge", d: "A post-war project linking old enemies by trade. Its cornerstones were cut from each nation's own ground." } },
    codex: [
      { t: "Fire Nation colonies", d: "A century of settlement made a tangled map. Peace meant deciding what to do with people who had been born on both sides of a line." },
      { t: "Trade as diplomacy", d: "Sokka's argument: a nation that sells you grain is less likely to burn your fields." }
    ]
  },

  "A new dawn": {
    k: "hunt", goal: "Clear the sanctuary for its first students",
    beats: [
      { n: "Toph", t: "The temple is structurally sound. The people who moved in are not. Some of them have been calling this ruin home since the war ended." },
      { n: "Katara", t: "A sanctuary for all four nations. Children from everywhere, learning together. Aang has been drawing this on walls for months." },
      { n: "Aang", t: "When I woke up, I was the last of my kind. I do not want that to be the end of the story. I want it to be the reason the story continues." }
    ],
    choice: { ask: "The warband's banners fly over the sanctuary.", o: [
      { t: "Offer them a place here.", r: "You are serious. They burned villages. ...But so did I, once. Fine. Ask them. I will be behind you.", e: "conviction" },
      { t: "Clear the walls first, talk after.", r: "That is the Toph answer, and I approve of it. Let us make some noise.", e: "charge" }
    ] },
    mid: { n: "Warband leader", t: "You want to teach children here? The world does not hand out second chances, Avatar. Not to me, and not to you." },
    bossLine: { n: "Rogue warband leader", t: "This is the only home we have left. You are not taking it to build a school for people who never fought." },
    rage: "Take the temple, then. See what is left of it when we are done.",
    side: { n: "Air acolyte", t: "Three prayer wheels were hidden in the hills when the temple emptied. Without them the morning rites cannot be made whole again.", task: "Recover three prayer wheels", k: "collect", done: "The wind will hear us again. It has been a long silence.", codex: { t: "The new Air Nation", d: "Not a restoration of what was lost, but something new: a sanctuary open to every nation, with one young Avatar keeping the door." } },
    codex: [
      { t: "The Air Nomads", d: "Temples in the mountains, gliders on the wind, and the oldest tradition of all: non-attachment." },
      { t: "Legacy", d: "Aang's last lesson in this tale is that a legacy is not a monument. It is a place where someone new can learn." }
    ]
  }
};
