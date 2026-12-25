/* Avatar: Legends of Two Eras — character roster.
   Every hero, antagonist, supporting ally and soldier used by the game.
   Colour values are hex ints used by the 3D model builder; looks drive the
   facial/bodily features (tattoos, scars, masks, hair, armour). */

var CHARACTERS = {
  /* ---------------- ATLA: heroes ---------------- */
  aang: { name: 'Aang', role: 'hero', era: 'aang', book: 'Water', title: 'The Last Airbender',
    skin: 0xe8c39a, hair: 0x2a2620, cloth: 0xf0b04e, cloth2: 0xc9752c, trim: 0xf7e2ad, eye: 0x5d6f72,
    build: 'teen', look: { arrow: true, airRobe: true, staff: true },
    bio: 'Frozen for a century, awake in a war he never chose. Aang bends air like laughter and carries a promise to a people who no longer exist.' },

  katara: { name: 'Katara', role: 'hero', era: 'aang', book: 'Water', title: 'The Painted Lady',
    skin: 0xc08a63, hair: 0x2a2018, cloth: 0x2f6f9e, cloth2: 0x23506f, trim: 0xe8eef0, eye: 0x5f8ca8,
    build: 'slim', look: { loopies: true, waterTribe: true },
    bio: 'The last waterbender of the South, and the first to believe the boy in the iceberg was more than a story.' },

  sokka: { name: 'Sokka', role: 'hero', era: 'aang', book: 'Water', title: 'Wolf Cove',
    skin: 0xc8926a, hair: 0x27211b, cloth: 0x2d5f86, cloth2: 0x24445f, trim: 0xc7d7e2, eye: 0x4e6d84,
    build: 'slim', look: { wolfTail: true, weapon: true },
    bio: 'A warrior with no bending and no shortage of plans. Sokka is the reason Team Avatar arrives anywhere with supplies and a bad pun.' },

  toph: { name: 'Toph Beifong', role: 'hero', era: 'aang', book: 'Earth', title: 'The Blind Bandit',
    skin: 0xe3b98f, hair: 0x2a2622, cloth: 0x8fae6a, cloth2: 0x6c854f, trim: 0xe6ddc0, eye: 0xc6d2bc,
    build: 'compact', look: { bun: true, fringe: true, blind: true, metalBand: true },
    bio: 'Raised in silk and kept in the dark, she learned the earth by listening to it. The greatest earthbender alive, and the least impressed by anyone.' },

  zuko: { name: 'Zuko', role: 'hero', era: 'aang', book: 'Fire', title: 'Prince of the Fire Nation',
    skin: 0xe0b184, hair: 0x1e1a19, cloth: 0x9a2d2d, cloth2: 0x6f2020, trim: 0xd7a84a, eye: 0xd7a94b,
    build: 'tall', look: { topknot: true, scar: true, fireArmor: true, swords: true },
    bio: 'Exiled, scarred and certain for years that capture would restore him. Zuko spends a lifetime learning that honour is not something you are given.' },

  iroh: { name: 'Uncle Iroh', role: 'side', era: 'aang', book: 'Water', title: 'The Dragon of the West',
    skin: 0xd8a878, hair: 0xc9c9c9, cloth: 0x6e4b3a, cloth2: 0x4c3128, trim: 0xd9b56a, eye: 0x8a6c4b,
    build: 'stout', look: { beard: true, bun: true, tea: true },
    bio: 'A retired general who plays Pai Sho and quotes proverbs until the moment they become a plan. The Fire Nation’s greatest shame and its only conscience.' },

  suki: { name: 'Suki', role: 'side', era: 'aang', book: 'Earth', title: 'Kyoshi Warrior',
    skin: 0xd8a87c, hair: 0x2a1f1a, cloth: 0x3c6b4f, cloth2: 0x2b4f3a, trim: 0xe8c98a, eye: 0x6b5a45,
    build: 'slim', look: { facepaint: true, bun: true, warrior: true },
    bio: 'Leader of Kyoshi Island’s warriors. Suki fights with a fan and a kind of calm that makes being disarmed look like a decision.' },

  bumi: { name: 'King Bumi', role: 'side', era: 'aang', book: 'Earth', title: 'Mad Genius of Omashu',
    skin: 0xc99a72, hair: 0xdedede, cloth: 0x6f8a4d, cloth2: 0x536a3a, trim: 0xd8c48a, eye: 0x6d7a52,
    build: 'stout', look: { wildHair: true, beard: true },
    bio: 'A hundred and twelve years old, and still the most dangerous man in any room he is allowed to keep a rock in.' },

  yue: { name: 'Princess Yue', role: 'side', era: 'aang', book: 'Water', title: 'Princess of the North',
    skin: 0xe6c8b0, hair: 0xf2f4f4, cloth: 0xdfeaf0, cloth2: 0x7faecc, trim: 0xcfe4ee, eye: 0x7fa8bd,
    build: 'slim', look: { longHair: true, waterTribe: true },
    bio: 'Born with a piece of the Moon’s spirit, and asked only once in her life to give it back.' },

  /* ---------------- ATLA: antagonists ---------------- */
  zhao: { name: 'Admiral Zhao', role: 'villain', era: 'aang', book: 'Water', title: 'Admiral of the Fire Navy',
    skin: 0xd9a97e, hair: 0x221c19, cloth: 0x5b2a2a, cloth2: 0x3d1c1c, trim: 0xc9a04a, eye: 0xb07a3a,
    build: 'tall', look: { sideburns: true, fireArmor: true, cape: true, admiral: true },
    bio: 'A commander who read the Moon Spirit as an obstacle to promotion. History remembers the siege more than the man, which would have suited him badly.' },

  azula: { name: 'Princess Azula', role: 'villain', era: 'aang', book: 'Earth', title: 'Fire Nation Prodigy',
    skin: 0xe4b78a, hair: 0x1a1517, cloth: 0x8f2a33, cloth2: 0x5c1a22, trim: 0xe0b34d, eye: 0xb98a3a,
    build: 'slim', look: { topknot: true, fireArmor: true, blueFlame: true, sharp: true },
    bio: 'Perfect, precise and always three moves ahead. Azula wins every battle she plans, and loses the war inside her own head.' },

  long_feng: { name: 'Long Feng', role: 'villain', era: 'aang', book: 'Earth', title: 'Grand Secretariat of Ba Sing Se',
    skin: 0xd6ab7d, hair: 0x24201c, cloth: 0x3f6b4a, cloth2: 0x2b4c34, trim: 0xc9b06a, eye: 0x5c6b4a,
    build: 'slim', look: { hat: true, robe: true, cape: true },
    bio: 'The man who decided a century of war was a rumour. Long Feng does not need an army; he needs a filing system and your silence.' },

  ozai: { name: 'Fire Lord Ozai', role: 'villain', era: 'aang', book: 'Fire', title: 'The Phoenix King',
    skin: 0xdba97c, hair: 0x191413, cloth: 0x6d1f22, cloth2: 0x3f1214, trim: 0xe0b34d, eye: 0xcf9a3c,
    build: 'tall', look: { longHair: true, goatee: true, crown: true, cape: true, fireRobe: true },
    bio: 'A second son who made himself a god. Ozai never fought a war he could not win by owning the sky first.' },

  /* ---------------- TLOK: heroes ---------------- */
  korra: { name: 'Korra', role: 'hero', era: 'korra', book: 'Air', title: 'The Avatar',
    skin: 0xb07a4e, hair: 0x3a2a21, cloth: 0x2f6f9e, cloth2: 0x23506f, trim: 0xdfe7ea, eye: 0x74a9c2,
    build: 'athletic', look: { ponytail: true, waterTribe: true, muscular: true },
    bio: 'Raised in a compound with the Avatar’s name already decided for her. Korra’s whole life is the argument between who she is and what she is for.' },

  mako: { name: 'Mako', role: 'hero', era: 'korra', book: 'Air', title: 'Fire Ferrets Captain',
    skin: 0xb08055, hair: 0x1d1a18, cloth: 0x2b2b30, cloth2: 0x1c1c20, trim: 0xb23a30, eye: 0xa8703a,
    build: 'slim', look: { shortHair: true, scarf: true, fireArmor: false },
    bio: 'Orphaned young, professional at nineteen. Mako trusts a plan, a shift schedule and his brother, in that order.' },

  bolin: { name: 'Bolin', role: 'hero', era: 'korra', book: 'Air', title: 'The Fire Ferrets',
    skin: 0xb08055, hair: 0x1d1a18, cloth: 0x4f7a52, cloth2: 0x365a3a, trim: 0xd9c48a, eye: 0x6fa45f,
    build: 'stout', look: { shortHair: true, earthWear: true, comic: true },
    bio: 'The warmest person in any room, which is remarkable for someone whose element is the ground. Bolin proves kindness is a kind of strength.' },

  asami: { name: 'Asami Sato', role: 'hero', era: 'korra', book: 'Air', title: 'Future Industries',
    skin: 0xe4c1a4, hair: 0x17141a, cloth: 0x2a2226, cloth2: 0x8f2f2c, trim: 0xb2352f, eye: 0x4f8a5c,
    build: 'slim', look: { longHair: true, coat: true, elegant: true },
    bio: 'Engineer, heiress and the only person in Republic City who treats a crisis like a design problem with a deadline.' },

  tenzin: { name: 'Tenzin', role: 'side', era: 'korra', book: 'Air', title: 'Airbending Master',
    skin: 0xd9ab80, hair: 0x2a2620, cloth: 0xd4712f, cloth2: 0xe0a545, trim: 0xf4d79b, eye: 0x6f8a7a,
    build: 'tall', look: { arrow: true, airRobe: true, goatee: true },
    bio: 'Son of the last Avatar, father of the future one, and a man who has spent his life trying to be patient enough for both.' },

  jinora: { name: 'Jinora', role: 'side', era: 'korra', book: 'Spirits', title: 'Airbending Master',
    skin: 0xdfb489, hair: 0x5a3b25, cloth: 0xe0a545, cloth2: 0xd4712f, trim: 0xf4d79b, eye: 0x7a5a3a,
    build: 'child', look: { shortHair: true, airRobe: true, arrow: true },
    bio: 'Quiet where her siblings are loud, and the first of the new generation to hear the spirits answer back.' },

  lin: { name: 'Lin Beifong', role: 'side', era: 'korra', book: 'Air', title: 'Chief of Police',
    skin: 0xd9ab80, hair: 0x9a9a9a, cloth: 0x54605a, cloth2: 0x3a4440, trim: 0x9aa3a0, eye: 0x7f8a80,
    build: 'athletic', look: { shortHair: true, scar: true, metalBand: true, armor: true },
    bio: 'Toph’s daughter and the city’s sharpest edge. Lin would rather be right about a rule than liked by the person breaking it.' },

  suyin: { name: 'Suyin Beifong', role: 'side', era: 'korra', book: 'Change', title: 'Founder of Zaofu',
    skin: 0xd9ab80, hair: 0x2a2622, cloth: 0x4f6f74, cloth2: 0x37545a, trim: 0xb9c2c0, eye: 0x5f7f70,
    build: 'slim', look: { bun: true, metalBand: true, elegant: true },
    bio: 'She built a city out of a bet that people could be trusted, then spent her life proving the bet was sound.' },

  kai: { name: 'Kai', role: 'side', era: 'korra', book: 'Change', title: 'New Airbender',
    skin: 0xc98f62, hair: 0x2a201a, cloth: 0xe0a545, cloth2: 0xd4712f, trim: 0xf4d79b, eye: 0x6b4a33,
    build: 'teen', look: { shaved: true, airRobe: true },
    bio: 'A thief who stole a glider and accidentally found a purpose. The Air Nation’s first new student was nobody’s idea of a monk.' },

  varrick: { name: 'Varrick', role: 'side', era: 'korra', book: 'Air', title: 'Industrialist',
    skin: 0xdcaa80, hair: 0x3a2a1e, cloth: 0x6f5a3a, cloth2: 0x4a3a26, trim: 0xc9a45c, eye: 0x6a5233,
    build: 'slim', look: { shortHair: true, mustache: true, coat: true },
    bio: 'Genius inventor, shameless profiteer, and somehow always in the room where history is decided.' },

  zhu_li: { name: 'Zhu Li', role: 'side', era: 'korra', book: 'Balance', title: 'Assistant',
    skin: 0xdcb186, hair: 0x211d1a, cloth: 0x2f2b34, cloth2: 0x1f1c24, trim: 0x8f8fa8, eye: 0x4a3b30,
    build: 'slim', look: { bob: true, glasses: true, coat: true },
    bio: 'The only person Varrick listens to, which makes her the most quietly powerful person in the United Republic.' },

  /* ---------------- TLOK: antagonists ---------------- */
  amon: { name: 'Amon', role: 'villain', era: 'korra', book: 'Air', title: 'The Voice of the Equalists',
    skin: 0xf2efe6, hair: 0x24262b, cloth: 0x24262b, cloth2: 0x14161a, trim: 0x8d2f36, eye: 0x2a2a2a,
    build: 'tall', look: { mask: true, hood: true, coat: true, cape: true },
    bio: 'A mask, a cause and a borrowed story. Noatak turned the city’s real grievance into a weapon and then could not put it down.' },

  unalaq: { name: 'Chief Unalaq', role: 'villain', era: 'korra', book: 'Spirits', title: 'Chief of the Northern Water Tribe',
    skin: 0xb98a5f, hair: 0x241d19, cloth: 0x274a63, cloth2: 0x18334a, trim: 0xd9e6ee, eye: 0x6fa8c2,
    build: 'tall', look: { topknot: true, robe: true, waterTribe: true, darkAura: true },
    bio: 'A man who loved the spirits sincerely and himself more. Unalaq believed balance meant the world kneeling to a single order.' },

  zaheer: { name: 'Zaheer', role: 'villain', era: 'korra', book: 'Change', title: 'Leader of the Red Lotus',
    skin: 0xc09068, hair: 0x2b2723, cloth: 0x4c5c3f, cloth2: 0x35422c, trim: 0x8a9a6a, eye: 0x5f7a52,
    build: 'athletic', look: { shaved: true, goatee: true, airRobe: true, tattoos: true },
    bio: 'An airbender who read the Air Nomads’ freedom and skipped the part about mercy. He wanted a world without authority, and started by removing its Avatar.' },

  kuvira: { name: 'Kuvira', role: 'villain', era: 'korra', book: 'Balance', title: 'The Great Uniter',
    skin: 0xdcae83, hair: 0x1f1a18, cloth: 0x5b6b5f, cloth2: 0x3e4c42, trim: 0x9fa8a4, eye: 0x5f7a6a,
    build: 'athletic', look: { bun: true, metalBand: true, armor: true, uniform: true, scarCheek: true },
    bio: 'She walked into a broken kingdom with a rail line and a promise, and discovered that saving people and owning them can feel identical from the inside.' },

  /* ---------------- soldiers, spirits, civilians ---------------- */
  fire_soldier: { name: 'Fire Nation soldier', role: 'mook', era: 'aang', book: 'Fire', title: 'Fire Nation Army',
    skin: 0xd8a97e, hair: 0x221c19, cloth: 0x8f2b2b, cloth2: 0x5c1c1c, trim: 0x3b3b3b, eye: 0x8a5a33,
    build: 'slim', look: { helmet: true, fireArmor: true },
    bio: 'Conscripts and volunteers of a war machine that has been running longer than most of them have been alive.' },

  combustion: { name: 'Combustion Man', role: 'villain', era: 'aang', book: 'Fire', title: 'Assassin',
    skin: 0xc0916a, hair: 0x1c1a18, cloth: 0x3a3a3a, cloth2: 0x22221f, trim: 0x8d2f2f, eye: 0x7a5a3a,
    build: 'huge', look: { shaved: true, thirdEye: true, armor: true },
    bio: 'A bounty hunter who fires a single line of annihilation from his forehead. He does not negotiate, and he rarely needs to.' },

  earthbender: { name: 'Earth Rumble fighter', role: 'mook', era: 'aang', book: 'Earth', title: 'Earth Rumble',
    skin: 0xc99a72, hair: 0x2a221a, cloth: 0x7a8a4d, cloth2: 0x4d5a34, trim: 0xc9b06a, eye: 0x6d7a52,
    build: 'huge', look: { shaved: true, earthWear: true, muscular: true },
    bio: 'Underground brawlers who fight for a belt, a purse and the noise of the crowd.' },

  equalist: { name: 'Equalist', role: 'mook', era: 'korra', book: 'Air', title: 'Equalist Movement',
    skin: 0xc99a72, hair: 0x24211f, cloth: 0x24262b, cloth2: 0x15171b, trim: 0x8d2f36, eye: 0x4a3b30,
    build: 'slim', look: { mask: true, hood: true, coat: true },
    bio: 'Ordinary people who were told they had no power, and were handed a mask and a reason.' },

  dark_spirit: { name: 'Dark spirit', role: 'mook', era: 'korra', book: 'Spirits', title: 'Corrupted spirit',
    skin: 0x3a2a44, hair: 0x2a1a33, cloth: 0x4a2a55, cloth2: 0x2a1633, trim: 0xb56ad8, eye: 0xff7a4a,
    build: 'tall', look: { spirit: true, hood: true, darkAura: true },
    bio: 'A spirit wounded by neglect and human greed, answering in the only language it has left.' },

  red_lotus: { name: 'Red Lotus sentry', role: 'mook', era: 'korra', book: 'Change', title: 'Red Lotus',
    skin: 0xc09a72, hair: 0x231f1c, cloth: 0x5b2222, cloth2: 0x3a1414, trim: 0x8a2a2a, eye: 0x5a3a2a,
    build: 'athletic', look: { mask: true, hood: true, robe: true },
    bio: 'Anarchists who trained for thirteen years to end one idea, and never decided what would replace it.' },

  earth_empire: { name: 'Earth Empire soldier', role: 'mook', era: 'korra', book: 'Balance', title: 'Earth Empire',
    skin: 0xc99a72, hair: 0x24211f, cloth: 0x59695c, cloth2: 0x3a463c, trim: 0x9fa8a4, eye: 0x5a5a44,
    build: 'slim', look: { helmet: true, armor: true, uniform: true },
    bio: 'Kuvira’s army: order made visible, marching in step toward a future they were promised.' },

  civilian: { name: 'Citizen of the Four Nations', role: 'neutral', era: 'aang', book: '—', title: 'The world itself',
    skin: 0xc99a72, hair: 0x2a2018, cloth: 0xa78a63, cloth2: 0x7d6647, trim: 0xd8c9a8, eye: 0x5a4a3a,
    build: 'slim', look: { shortHair: true, robe: true },
    bio: 'Farmers, traders, refugees and dock workers. Every war in this story is fought over them, and every peace is kept by them.' }
};

/* Which antagonist model carries each chapter's confrontation. */
var BOSS_BY_CHAPTER = {
  'The boy in the iceberg': 'zuko',
  'The waterbending scroll': 'zuko',
  'Siege of the North': 'zhao',
  'A lesson in patience': 'fire_soldier',
  'The blind bandit': 'earthbender',
  'The crossroads': 'azula',
  'The day of black sun': 'azula',
  'A different kind of fire': 'combustion',
  'Sozin’s comet': 'ozai',
  'After the silence': 'fire_soldier',
  'Bridges between nations': 'earthbender',
  'A new dawn': 'earthbender',
  'Welcome to Republic City': 'equalist',
  'A city divided': 'equalist',
  'The voice of fear': 'amon',
  'The southern lights': 'dark_spirit',
  'Between worlds': 'dark_spirit',
  'Harmonic convergence': 'unalaq',
  'Winds of change': 'red_lotus',
  'The metal clan': 'red_lotus',
  'Venom of the Red Lotus': 'zaheer',
  'Korra alone': 'dark_spirit',
  'The price of order': 'earth_empire',
  'The last stand': 'kuvira'
};

/* Display names for confrontations whose campaign label is a role, not a person. */
var BOSS_LABEL = {
  'The boy in the iceberg': 'Prince Zuko',
  'The waterbending scroll': 'Prince Zuko',
  'A lesson in patience': 'Fire Nation captain',
  'The blind bandit': 'Earth Rumble champion',
  'The day of black sun': 'Princess Azula',
  'A different kind of fire': 'Combustion Man',
  'After the silence': 'Renegade captain',
  'Bridges between nations': 'Arms smuggler',
  'A new dawn': 'Warband leader',
  'Welcome to Republic City': 'Triple Threat enforcer',
  'A city divided': 'Equalist lieutenant',
  'The southern lights': 'Angered spirit',
  'Between worlds': 'Dark spirit',
  'Winds of change': 'Red Lotus sentry',
  'The metal clan': 'Red Lotus infiltrator',
  'Korra alone': 'Echo of fear',
  'The price of order': 'Earth Empire commander'
};

/* Which ally model stands beside you, chosen from the chapter's first scene. */
var ALLY_BY_SPEAKER = {
  'Katara': 'katara', 'Sokka': 'sokka', 'Toph': 'toph', 'Zuko': 'zuko',
  'Yue': 'yue', 'Master Pakku': 'katara', 'King Bumi': 'bumi', 'Bumi': 'bumi',
  'Tenzin': 'tenzin', 'Mako': 'mako', 'Bolin': 'bolin', 'Jinora': 'jinora',
  'Suyin': 'suyin', 'Opal': 'kai', 'Asami': 'asami', 'Kai': 'kai'
};

/* Book framing: prologue and antagonist roster shown on the book screen. */
var BOOK_ARCS = {
  'Water': { theme: 'The world is not waiting for you', villains: ['zuko', 'zhao'],
    prologue: 'A century after the Air Nomads were burned from the sky, two children split an iceberg and found a boy inside it. He is twelve. He is the last of his kind. He is also the only person who can end this war, and he does not know it yet.' },
  'Earth': { theme: 'The wall is the lie', villains: ['long_feng', 'azula'],
    prologue: 'The Earth Kingdom is a fortress with a rumour inside it: that the war is elsewhere. Long Feng keeps that rumour alive with paperwork and silence, while a princess with perfect aim waits for the right crack.' },
  'Fire': { theme: 'Fire is not the enemy', villains: ['azula', 'ozai'],
    prologue: 'To end the war you must walk into the nation that began it, in borrowed clothes, and learn that the people you feared are also people.' },
  'Avatar Legacy': { theme: 'Peace is the harder work', villains: [],
    prologue: 'Original, non-canonical epilogue. The comet has passed, the Fire Lord has fallen, and the real work — roads, grain, forgiveness — has only just begun.' },
  'Air': { theme: 'A city that forgot its own promise', villains: ['amon'],
    prologue: 'Seventy years after the war, Republic City is a promise written in steel: four nations, one skyline. In the shadows below it, a masked man is reading that promise aloud and finding it empty.' },
  'Spirits': { theme: 'The door they closed', villains: ['unalaq'],
    prologue: 'The spirits were never gone. They were waiting on the other side of a door that the Avatar’s own ancestor closed, listening to a world that stopped speaking to them.' },
  'Change': { theme: 'Freedom without mercy', villains: ['zaheer'],
    prologue: 'When the walls came down, something else came through: airbenders who never asked for the gift, and four prisoners who studied the Avatar’s whole history to learn how to end it.' },
  'Balance': { theme: 'Order without consent', villains: ['kuvira'],
    prologue: 'A broken kingdom found a leader who promised trains, roofs and safety — and took every choice in exchange. The Avatar returns to a world that has learned to prefer being managed.' }
};

/* Closing text shown when a book's final chapter is completed. */
var BOOK_EPILOGUE = {
  'Water': 'The North survives, but the Moon owes its light to a princess who gave hers. Aang has water behind him now. Ahead lies a continent of stone, and a teacher who will not be hurried.',
  'Earth': 'Ba Sing Se falls in a single evening, and the Earth Kingdom learns that its wall was never the wall. Aang wakes on a ship with a scar in his back and a war still running.',
  'Fire': 'The comet leaves, the Fire Lord kneels, and the war ends not with a death but with a decision. Zuko takes a throne he never expected to want; Aang takes on the harder work of peace.',
  'Avatar Legacy': 'The sanctuary opens its doors. Aang’s story ends here, in this telling — not with a world without conflict, but with a world that has learned to sit down together.',
  'Air': 'Amon’s mask is gone, and so is the city’s certainty. Korra airbends for the first time on the stone steps of the arena, and Republic City begins the long argument about who gets to bend at all.',
  'Spirits': 'The portals stay open. Korra loses ten thousand years of advice and keeps the only thing that was ever really hers: the decision to walk into the dark and come back with an answer.',
  'Change': 'The Red Lotus falls, the airbenders carry their Avatar home, and the poison leaves scars that will not heal on schedule. The Air Nation exists again, and Korra does not know who she is.',
  'Balance': 'A spirit portal opens where a weapon fired. Kuvira is spared, the city exhales, and Korra walks into a new world beside someone she chose — which is, at last, a kind of balance.'
};

/* One spirit/balance thread for the intro and resolution of every chapter.
   These lines connect the two eras without changing canon events or antagonists. */
var SPIRIT_THREADS = {
  "The boy in the iceberg": "Aang ended the war by refusing to become the Fire Lord. Korra later learns that being the Avatar means more than winning a fight.",
  "The waterbending scroll": "Water teaches that balance is movement, not stillness. Every later Avatar must learn when to yield and when to hold.",
  "Siege of the North": "When the Moon Spirit faltered, the whole world felt it. Korra will one day fight to keep the spirit world open to change.",
  "A lesson in patience": "Bumi teaches that balance knows when to wait. Korra will learn the same lesson from Toph, many years later.",
  "The blind bandit": "Toph feels the world instead of seeing it. That kind of listening is the root of every spiritual bond in the Avatar cycle.",
  "The crossroads": "A city can fall when its defenders choose fear over truth. Korra will face the same test inside Republic City.",
  "The day of black sun": "The eclipse strips power away for eight minutes. Zaheer will later try to strip the Avatar of power for good.",
  "A different kind of fire": "Zuko learns that fire can give life. Korra will learn that her own element is not only water and force, but change.",
  "Sozin’s comet": "Aang chooses mercy over killing. That choice echoes into Korra’s decision to save Kuvira from the spirit weapon’s blast.",
  "After the silence": "Rebuilding asks more patience than war. The same truth shapes Korra’s work in a world that prefers order to freedom.",
  "Bridges between nations": "A bridge is a balance held in stone and steel. Every road Korra later defends begins with the promise made here.",
  "A new dawn": "Aang leaves a world willing to learn together. Korra inherits that hope, and the harder task of keeping it alive.",
  "Welcome to Republic City": "Aang’s dream of one shared city has become a place of unequal power. Korra must now ask who is heard in that city.",
  "A city divided": "Amon feeds on a real wound. Korra begins to see what Aang learned before her: balance needs justice, not only victory.",
  "The voice of fear": "Korra is asked to be more than her bending. Aang once faced the same question when he was told he was only a weapon of the Avatar State.",
  "The southern lights": "The portals Aang’s era kept closed begin to stir. Spirits do not disappear; they wait for balance to return.",
  "Between worlds": "Korra walks where Aang once walked. The spirit world still answers what each Avatar brings into it.",
  "Harmonic convergence": "The cycle itself is tested. Through every era, the Avatar persists as the world’s bridge between light and change.",
  "Winds of change": "Air returns to the world after a century of silence. Aang’s grief becomes Korra’s task: to make room for a people to begin again.",
  "The metal clan": "Metalbending grows from Toph’s stubborn bond with the earth. Korra sees how tightly a guardian’s gift can also become a wall.",
  "Venom of the Red Lotus": "Zaheer attacks the Avatar’s bond with her past lives. The spirit that carried Aang still answers, even when Korra cannot hear it clearly.",
  "Korra alone": "Korra carries poison and fear. Aang carried a war and the last of his people. Each Avatar learns that balance begins inside.",
  "The price of order": "Kuvira promises safety in exchange for choice. Korra must decide whether balance can ever be forced on people.",
  "The last stand": "A new spirit portal opens in Republic City. The era of Aang and the era of Korra meet again in the same choice: save people before defeating an enemy."
};
