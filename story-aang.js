/* Avatar: Legends of Two Eras — Aang campaign story data.
   Every chapter now carries its own scenes, a choice, a mid-mission beat,
   an optional side favor and lore entries for the journal.
   Chapter runtime target: ~25 minutes of active play on first playthrough.
*/

var STORY = {

  /* -------------------------------------------------------------
   * CHAPTER 1: The boy in the iceberg  (expanded to ~6 beats)
   * ------------------------------------------------------------- */
  "The boy in the iceberg": {
    k: "relics",
    goal: "Turn back the raid on the village",
    beats: [
      /* BEAT 1: Opening Talk & Choice */
      {
        id: "open",
        type: "talk",
        short: "Opening Talk",
        title: "The Raid Begins",
        desc: "Fire Nation raiders attack the Southern Water Tribe village. Aang, Katara and Sokka must defend the villagers.",
        enter: [
          { n: "Katara", t: "The raiders came out of the fog before dawn. Sokka is holding the wall with three boys and a boomerang, and he will not admit that he needs help." },
          { n: "Sokka", t: "I heard that. The Fire Nation marked the ridge with three signal banners. Take out the soldiers beside them and no ship answers their call." },
          { n: "Aang", t: "A hundred years ago I ran from this. I am not running now. But I have never truly fought anyone before." }
        ],
        done: [
          { n: "Sokka", t: "The village is holding, but we're surrounded." },
          { n: "Katara", t: "Aang, look - the sky ships are coming in low." }
        ]
      },

      /* BEAT 2: Trial of Tide - Wake the seals */
      {
        id: "tide",
        type: "trial",
        short: "Trial of Tide",
        title: "Trial of the Tide",
        desc: "The raiders use fire pots to hold the lane. Wake the three tide seals with Water (key 2). Their water smothers the flames and opens the road to the wall.",
        enter: [
          { n: "Katara", t: "The raiders use fire pots to hold the lane. The old tide seals still answer waterbending. Wake them, and the flood will drown every flame in the road." },
          { n: "Sokka", t: "And I will keep the families behind the ice ridge while you do it. Try to look heroic from a distance." }
        ],
        done: [
          { n: "Sokka", t: "The fires are out and the lane is open! That is the first time today something went according to plan." },
          { n: "Katara", t: "The village is still in danger. Sokka, where are the families? Get them to the tunnels." }
        ]
      },

      /* BEAT 3: Rescue the Families */
      {
        id: "families",
        type: "rescue",
        short: "Guide villagers",
        title: "Get the Families Out",
        desc: "Clear the raiders beside each villager, then press E to guide them to the safe point by the village gate.",
        config: {
          victims: [[-11, 13], [10, 15], [-8, 0]],
          safe: [0, 21.5],
          names: ["Elder Kori", "Mother Lita", "Boy Tane"],
          guards: 2,
          guardTypes: ["grunt", "archer"],
          reinforce: 2,
          victimHp: 60
        },
        enter: [
          { n: "Sokka", t: "Three families are pinned between the raiders and the huts. Clear the guards and send them to me at the gate." },
          { n: "Katara", t: "Sokka will signal the route. Aang, watch the archers on the left." }
        ],
        done: [
          { n: "Sokka", t: "Everyone I could find is through the gate. But two raiders ran for the ridge with signal banners." },
          { n: "Katara", t: "If those banners call the ship, the village will not hold." }
        ]
      },

      /* BEAT 4: Sabotage - Cut the signal banners */
      {
        id: "banners",
        type: "sabotage",
        short: "Signal banners",
        title: "Cut Down the Signal Banners",
        desc: "Clear the raiders guarding each signal banner, then press E to cut it down. No banner means no reinforcements from the ship.",
        config: {
          spots: [[-12, 14], [11, 10], [-7, -4]],
          item: "signal banner",
          plural: "signal banners",
          verb: "Cut down",
          kind: "banner",
          guards: 2,
          guardTypes: ["grunt", "archer"],
          reinforce: 2
        },
        enter: [
          { n: "Sokka", t: "Three signal banners on the ridge. Cut them down before the ship answers." },
          { n: "Katara", t: "We will hold the lane. Aang, you are faster than their runners." }
        ],
        done: [
          { n: "Sokka", t: "No banners, no signal. The ship is blind. Now all we have to do is survive the prince who was already on the beach." },
          { n: "Katara", t: "He is coming this way. Stand with us." }
        ]
      },

      /* BEAT 5: Defense - Hold the village wall */
      {
        id: "wall",
        type: "defend",
        short: "Protect the wall",
        title: "Hold the Village Wall",
        desc: "Stay inside the marked ring and stop raiders before they break the wall. Keep the wall above 0% until the assault ends.",
        config: {
          center: [0, 15],
          radius: 8.5,
          duration: 26,
          waves: 3,
          integrity: 100,
          label: "the wall",
          guardTypes: ["grunt", "grunt", "archer", "brute"],
          drain: 4.5,
          outsideDrain: 1.8
        },
        allyWarn: "Aang! Step back to me. The wall can spare one breath, but it cannot spare you.",
        enter: [
          { n: "Katara", t: "The villagers are behind the wall. If it breaks, everything we saved is lost." },
          { n: "Sokka", t: "I will keep the wall standing. You keep the raiders off it. Good plan? Good plan." }
        ],
        done: [
          { n: "Sokka", t: "The wall held! And look who decided to show up himself." },
          { n: "Katara", t: "Zuko. Aang, before you step forward, remember what we chose today." }
        ]
      },

      /* BEAT 6: Boss - Face Prince Zuko */
      {
        id: "zuko",
        type: "boss",
        short: "Face Prince Zuko",
        title: "The Confrontation",
        phases: [
          {
            boss: "You flood a village and call it a victory? I call it a delay.",
            ally: "He is wide open when he fires! Keep moving and he cannot land a hit."
          },
          {
            boss: "My father gave me this scar for refusing to fight. I will not fail him now.",
            ally: "He is burning out! Wear him down. Water in the face, and do not let him breathe!"
          }
        ],
        done: [
          { n: "Katara", t: "He is down. The ship is pulling away from the shore." },
          { n: "Sokka", t: "Good. And Aang? That village owes you two. We go north together." }
        ]
      }
    ],

    /* Optional side favor that can trigger during or after the chapter */
    side: {
      n: "Kanna",
      t: "Three charms of my mother were scattered when the raiders searched the huts. Bring them home and I will tell you what the South still remembers.",
      task: "Recover three heirloom charms",
      k: "collect",
      done: "You carry more than bending, child. You carry the memory of a people.",
      codex: {
        t: "Gran-Gran's charms",
        d: "Whalebone and blue glass, worn by the women of the Southern Water Tribe before the raids began."
      }
    },

    codex: [
      {
        t: "The Southern Water Tribe",
        d: "A scattered people of ice, whale-song and stubborn hope. A century of raids has taken their benders, but not their memory of them."
      },
      {
        t: "The Hundred Year War",
        d: "Sozin's comet gave the Fire Nation one night of terrible power. The war that followed outlived the man who began it."
      }
    ]
  },

  /* -------------------------------------------------------------
   * CHAPTER 2: The waterbending scroll (expanded)
   * ------------------------------------------------------------- */
  "The waterbending scroll": {
    k: "hunt",
    goal: "Clear the river shrine of pirates",
    beats: [
      {
        id: "tide2",
        type: "trial",
        short: "Trial of Tide",
        title: "Trial of the Tide",
        desc: "The pirates blocked the river path with a stolen barricade. Wake the three tide seals with Water (key 2) and let the river pull it apart.",
        enter: [
          { n: "Katara", t: "The river is high, and the pirates blocked the only path with their stolen barricade. Wake the tide seals and water will do the heavy work for us." },
          { n: "Sokka", t: "I have a boomerang and a bad feeling. Wake the seals fast." }
        ],
        done: [
          { n: "Sokka", t: "The barricade is gone! And so is our scroll. A runner took it down the bank!" },
          { n: "Katara", t: "After him!" }
        ]
      },

      {
        id: "thief",
        type: "chase",
        short: "Catch the thief",
        title: "Chase Down the Scroll Thief",
        desc: "Hit the fleeing thief with bending until their stamina runs out. Archers cover their escape.",
        config: {
          start: [0, 10],
          path: [[-10, 12], [10, 10], [11, -2], [-9, -4], [0, 4]],
          name: "Scroll thief",
          hp: 110,
          escorts: 2,
          speed: 5.4,
          label: "Scroll thief"
        },
        enter: [
          { n: "Katara", t: "He is fast. Slow him with Water, then close the gap." },
          { n: "Sokka", t: "I will watch the archers. You hit the runner." }
        ],
        done: [
          { n: "Katara", t: "The scroll! Still dry. Oh, thank you." },
          { n: "Sokka", t: "One problem. The rest of the pirates know we have it." }
        ]
      },

      {
        id: "mate",
        type: "duel",
        short: "Pirate first mate",
        title: "Defeat the Pirate First Mate",
        desc: "Break the first mate and his guards to clear the north bank.",
        config: {
          at: [2, 6],
          name: "Pirate first mate",
          hp: 210,
          adds: 2,
          addTypes: ["grunt", "archer"],
          taunt: "You steal from us and expect to walk north? The captain wants that scroll back.",
          midTaunt: "You hit hard for a bald monk. Boys! Tear the river up!",
          midAlly: "Stay steady, Aang! I will wash his footing out from under him."
        },
        enter: [
          { n: "Sokka", t: "Their first mate is blocking the north bank. He looks like a wall with opinions." },
          { n: "Katara", t: "Then we make a door." }
        ],
        done: [
          { n: "Katara", t: "That is the last of the deck crew." },
          { n: "Sokka", t: "Look sharp. The patrol ship has been watching the whole fight." }
        ]
      },

      {
        id: "zuko2",
        type: "boss",
        short: "Face Prince Zuko",
        title: "The Confrontation",
        phases: [
          {
            boss: "A stolen scroll of water tricks. You are thieves as well as fugitives.",
            ally: "He is fast, Aang! Put water between you. He cannot burn what he cannot reach."
          },
          {
            boss: "I have chased you from the ice to the river. I will not leave empty-handed.",
            ally: "He is running out of steam! My boomerang says hello!"
          }
        ],
        done: [
          { n: "Sokka", t: "And do not come back! ...I hope he does not come back." },
          { n: "Katara", t: "Come on, Aang. The North is still a long way up the river." }
        ]
      }
    ],

    side: {
      n: "River trader",
      t: "A crate of my cargo washed into the reeds when the fight started. Three jars of seal-oil, that is all I ask. My family eats because of them.",
      task: "Recover three lost cargo jars",
      k: "collect",
      done: "Bless the water and the hands that carry it. Take this, and travel safe.",
      codex: {
        t: "River trade",
        d: "Before the war, Earth Kingdom rivers carried grain, silk and news between villages. Now they carry soldiers and whoever is quick enough to avoid them."
      }
    },

    codex: [
      {
        t: "The waterbending scroll",
        d: "Forms copied by hand and sold along the river. A teacher's memory, written down so it cannot be confiscated with the teacher."
      },
      {
        t: "Pirates of the Earth Kingdom rivers",
        d: "Opportunists who learned that a war makes every road a toll road. They answer to no flag, only to profit."
      }
    ]
  },

  /* -------------------------------------------------------------
   * CHAPTER 3: Siege of the North (expanded)
   * ------------------------------------------------------------- */
  "Siege of the North": {
    k: "siege",
    goal: "Hold the Spirit Oasis until the moon rises",
    beats: [
      {
        id: "tide3",
        type: "trial",
        short: "Trial of Tide",
        title: "Trial of the Tide",
        desc: "Zhao's ships have frozen the canals shut. Wake the three tide seals with Water (key 2) to open a path toward the Spirit Oasis.",
        enter: [
          { n: "Yue", t: "The canals are freezing shut under Zhao's ships. The old tide seals can still call the water. Wake them, and the city will have a path to the Spirit Oasis." },
          { n: "Master Pakku", t: "And stop watching the water, boy. Use it." }
        ],
        done: [
          { n: "Yue", t: "The canal is open! The healers are already moving." },
          { n: "Master Pakku", t: "Good. Now the real siege begins." }
        ]
      },

      {
        id: "teams",
        type: "rescue",
        short: "Save canal teams",
        title: "Save the Canal Teams",
        desc: "Clear the Fire Nation soldiers beside each canal worker, then press E to guide them to the safe point.",
        config: {
          victims: [[-11, 12], [10, 12], [-8, 0]],
          safe: [0, 21.5],
          names: ["Canal healer", "Water apprentice", "Old fisherman"],
          guards: 2,
          guardTypes: ["grunt", "archer"],
          reinforce: 2,
          victimHp: 60
        },
        enter: [
          { n: "Yue", t: "Three canal teams are trapped between the ships and the ice. They cannot swim in armor." },
          { n: "Aang", t: "Then we pull them out of the cold. Point me at the first one." }
        ],
        done: [
          { n: "Yue", t: "They are safe, thanks to you. But Zhao's soldiers are marching on the oasis." },
          { n: "Master Pakku", t: "To the oasis. Now." }
        ]
      },

      {
        id: "oasis",
        type: "defend",
        short: "Hold the oasis",
        title: "Hold the Spirit Oasis",
        desc: "Stay inside the marked ring and keep Zhao's soldiers away from the Spirit Oasis until the assault ends.",
        config: {
          center: [0, 10],
          radius: 8.5,
          duration: 28,
          waves: 3,
          integrity: 100,
          label: "the oasis",
          guardTypes: ["grunt", "grunt", "archer", "brute"],
          drain: 4.5,
          outsideDrain: 1.8
        },
        allyWarn: "Aang, come back to the pool! The oasis needs you close.",
        enter: [
          { n: "Yue", t: "This is the heart of the North. Zhao's soldiers are coming from every side." },
          { n: "Master Pakku", t: "Stand where the water can reach you. Then bend." }
        ],
        done: [
          { n: "Yue", t: "The oasis still glows. The Moon Spirit is still with us." },
          { n: "Master Pakku", t: "For one minute, you listened to the water. Now the admiral is coming himself." }
        ]
      },

      {
        id: "zhao",
        type: "boss",
        short: "Face Admiral Zhao",
        title: "The Confrontation",
        phases: [
          {
            boss: "The Moon Spirit has hidden behind a wall of ice. I will drag her out of the sky.",
            ally: "He is angry, and anger makes him careless. Let the water carry his fire away."
          },
          {
            boss: "When I kill the Moon, the Water Tribes will learn there is no power but the Fire Nation.",
            ally: "Aang! The Moon is still singing. Keep him away from the pool!"
          }
        ],
        done: [
          { n: "Yue", t: "He is finished. The Moon is rising again." },
          { n: "Aang", t: "The North is safe. But Zhao's fleet left the city scarred. I still need a teacher for the earth." }
        ]
      }
    ],

    side: {
      n: "Healer Yagoda",
      t: "Three of my students ran toward the canals when the horns sounded. Find them before the ice does, and I will teach you what healing water remembers.",
      task: "Find three missing healers",
      k: "collect",
      done: "The water remembers every hand that touched it kindly. You have a healer's instinct, strange as that sounds for an Air Nomad.",
      codex: {
        t: "The Spirit Oasis",
        d: "A pool of living water at the top of the world, where the Moon and Ocean spirits circle one another as two fish."
      }
    },

    codex: [
      {
        t: "The Moon Spirit",
        d: "Tui, who pushes and pulls the tides, and whose mortal form was given to the world by a desperate princess."
      },
      {
        t: "The Northern Water Tribe",
        d: "A fortress of carved ice that has never fallen. Its strength is discipline, and its weakness is the belief that walls are enough."
      }
    ]
  }
};