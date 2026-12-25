/* Avatar: Legends of Two Eras — chapter adventure arcs.
   Each chapter has its own sequence of playable beats after the opening talk:
   conversations, varied action scenes, a multi-phase confrontation and a hook
   toward the next chapter. Text is original and follows the existing canon arc. */

var CHAPTER_ARCS = {};

CHAPTER_ARCS["The boy in the iceberg"] = {
  optionalTalk: [
    { n: "Katara", t: "You are quiet, Aang. What is it?" },
    { n: "Aang", t: "I keep thinking about the promise I broke a hundred years ago. I do not want to break another." },
    { n: "Katara", t: "Then we keep our promises one step at a time. I am here." }
  ],
  hook: [
    { n: "Katara", t: "The village is safe, and you have waterbending to learn. The Northern Water Tribe is a long way north, but we do not have to walk it alone." },
    { n: "Sokka", t: "I have packed supplies. Mostly my supplies. Appa can carry the rest." }
  ],
  beats: [
    { id: "tide", type: "trial", short: "Trial of Tide", title: "Trial of the Tide",
      desc: "The raiders use fire pots to hold the lane. Wake the three tide seals with Water (key 2). Their water smothers the flames and opens the road to the wall.",
      enter: [
        { n: "Katara", t: "The raiders use fire pots to hold the lane. The old tide seals still answer waterbending. Wake them, and the flood will drown every flame in the road." },
        { n: "Sokka", t: "And I will keep the families behind the ice ridge while you do it. Try to look heroic from a distance." }
      ],
      done: [
        { n: "Sokka", t: "The fires are out and the lane is open! That is the first time today something went according to plan." },
        { n: "Katara", t: "The village is still in danger. Sokka, where are the families? Get them to the tunnels." }
      ] },
    { id: "families", type: "rescue", short: "Guide villagers", title: "Get the families out",
      desc: "Clear the raiders beside each villager, then press E to guide them to the safe point by the village gate.",
      config: { victims: [[-11, 13], [10, 15], [-8, 0]], safe: [0, 21.5], names: ["Elder Kori", "Mother Lita", "Boy Tane"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Sokka", t: "Three families are pinned between the raiders and the huts. Clear the guards and send them to me at the gate." },
        { n: "Katara", t: "Sokka will signal the route. Aang, watch the archers on the left." }
      ],
      done: [
        { n: "Sokka", t: "Everyone I could find is through the gate. But two raiders ran for the ridge with signal banners." },
        { n: "Katara", t: "If those banners call the ship, the village will not hold." }
      ] },
    { id: "banners", type: "sabotage", short: "Signal banners", title: "Cut down the signal banners",
      desc: "Clear the raiders guarding each signal banner, then press E to cut it down. No banner means no reinforcements from the ship.",
      config: { spots: [[-12, 14], [11, 10], [-7, -4]], item: "signal banner", plural: "signal banners", verb: "Cut down", kind: "banner", guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2 },
      enter: [
        { n: "Sokka", t: "Three signal banners on the ridge. Cut them down before the ship answers." },
        { n: "Katara", t: "We will hold the lane. Aang, you are faster than their runners." }
      ],
      done: [
        { n: "Sokka", t: "No banners, no signal. The ship is blind. Now all we have to do is survive the prince who was already on the beach." },
        { n: "Katara", t: "He is coming this way. Stand with us." }
      ] },
    { id: "wall", type: "defend", short: "Protect the wall", title: "Hold the village wall",
      desc: "Stay inside the marked ring and stop raiders before they break the wall. Keep the wall above 0% until the assault ends.",
      config: { center: [0, 15], radius: 8.5, duration: 26, waves: 3, integrity: 100, label: "the wall", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Aang! Step back to me. The wall can spare one breath, but it cannot spare you.",
      enter: [
        { n: "Katara", t: "The villagers are behind the wall. If it breaks, everything we saved is lost." },
        { n: "Sokka", t: "I will keep the wall standing. You keep the raiders off it. Good plan? Good plan." }
      ],
      done: [
        { n: "Sokka", t: "The wall held! And look who decided to show up himself." },
        { n: "Katara", t: "Zuko. Aang, before you step forward, remember what we chose today." }
      ] },
    { id: "zuko", type: "boss", short: "Face Prince Zuko", title: "The confrontation",
      phases: [
        { boss: "You flood a village and call it a victory? I call it a delay.", ally: "He is wide open when he fires! Keep moving and he cannot land a hit." },
        { boss: "My father gave me this scar for refusing to fight. I will not fail him now.", ally: "He is burning out! Wear him down. Water in the face, and do not let him breathe!" }
      ],
      done: [
        { n: "Katara", t: "He is down. The ship is pulling away from the shore." },
        { n: "Sokka", t: "Good. And Aang? That village owes you two. We go north together." }
      ] }
  ]
};

CHAPTER_ARCS["The waterbending scroll"] = {
  optionalTalk: [
    { n: "Katara", t: "You are unusually quiet, Sokka." },
    { n: "Sokka", t: "I am practicing being humble. Katara says I need the practice." },
    { n: "Katara", t: "I said no such thing. I thought it very loudly." }
  ],
  hook: [
    { n: "Katara", t: "I have the scroll and a few new forms to practice. The Northern Water Tribe is still a long way up the river." },
    { n: "Sokka", t: "And I have a new rule: we never leave the supplies unguarded again." }
  ],
  beats: [
    { id: "tide", type: "trial", short: "Trial of Tide", title: "Trial of the Tide",
      desc: "The pirates blocked the river path with a stolen barricade. Wake the three tide seals with Water (key 2) and let the river pull it apart.",
      enter: [
        { n: "Katara", t: "The river is high, and the pirates blocked the only path with their stolen barricade. Wake the tide seals and water will do the heavy work for us." },
        { n: "Sokka", t: "I have a boomerang and a bad feeling. Wake the seals fast." }
      ],
      done: [
        { n: "Sokka", t: "The barricade is gone! And so is our scroll. A runner took it down the bank!" },
        { n: "Katara", t: "After him!" }
      ] },
    { id: "thief", type: "chase", short: "Catch the thief", title: "Chase down the scroll thief",
      desc: "Hit the fleeing thief with bending until their stamina runs out. Archers cover their escape.",
      config: { start: [0, 10], path: [[-10, 12], [10, 10], [11, -2], [-9, -4], [0, 4]], name: "Scroll thief", hp: 110, escorts: 2, speed: 5.4, label: "Scroll thief" },
      enter: [
        { n: "Katara", t: "He is fast. Slow him with Water, then close the gap." },
        { n: "Sokka", t: "I will watch the archers. You hit the runner." }
      ],
      done: [
        { n: "Katara", t: "The scroll! Still dry. Oh, thank you." },
        { n: "Sokka", t: "One problem. The rest of the pirates know we have it." }
      ] },
    { id: "mate", type: "duel", short: "Pirate first mate", title: "Defeat the pirate first mate",
      desc: "Break the first mate and his guards to clear the north bank.",
      config: { at: [2, 6], name: "Pirate first mate", hp: 210, adds: 2, addTypes: ["grunt", "archer"],
        taunt: "You steal from us and expect to walk north? The captain wants that scroll back.",
        midTaunt: "You hit hard for a bald monk. Boys! Tear the river up!",
        midAlly: "Stay steady, Aang! I will wash his footing out from under him." },
      enter: [
        { n: "Sokka", t: "Their first mate is blocking the north bank. He looks like a wall with opinions." },
        { n: "Katara", t: "Then we make a door." }
      ],
      done: [
        { n: "Katara", t: "That is the last of the deck crew." },
        { n: "Sokka", t: "Look sharp. The patrol ship has been watching the whole fight." }
      ] },
    { id: "zuko", type: "boss", short: "Face Prince Zuko", title: "The confrontation",
      phases: [
        { boss: "A stolen scroll of water tricks. You are thieves as well as fugitives.", ally: "He is fast, Aang! Put water between you. He cannot burn what he cannot reach." },
        { boss: "I have chased you from the ice to the river. I will not leave empty-handed.", ally: "He is running out of steam! My boomerang says hello!" }
      ],
      done: [
        { n: "Sokka", t: "And do not come back! ...I hope he does not come back." },
        { n: "Katara", t: "Come on, Aang. The North is still a long way up the river." }
      ] }
  ]
};

CHAPTER_ARCS["Siege of the North"] = {
  optionalTalk: [
    { n: "Yue", t: "May I ask what the Air Temples were like?" },
    { n: "Aang", t: "Quiet. The wind carried everything: bells, laughter, the smell of the gardens. I miss the voices." },
    { n: "Yue", t: "Then let this city's voices be a shelter for a while." }
  ],
  hook: [
    { n: "Yue", t: "The Moon is rising again, and the North will remember who stood beside it. But the war is not over, Aang. You still need a teacher for the earth." },
    { n: "Aang", t: "Then I will find one who listens to the ground before I listen to anything else." }
  ],
  beats: [
    { id: "tide", type: "trial", short: "Trial of Tide", title: "Trial of the Tide",
      desc: "Zhao's ships have frozen the canals shut. Wake the three tide seals with Water (key 2) to open a path toward the Spirit Oasis.",
      enter: [
        { n: "Yue", t: "The canals are freezing shut under Zhao's ships. The old tide seals can still call the water. Wake them, and the city will have a path to the Spirit Oasis." },
        { n: "Master Pakku", t: "And stop watching the water, boy. Use it." }
      ],
      done: [
        { n: "Yue", t: "The canal is open! The healers are already moving." },
        { n: "Master Pakku", t: "Good. Now the real siege begins." }
      ] },
    { id: "teams", type: "rescue", short: "Save canal teams", title: "Save the canal teams",
      desc: "Clear the Fire Nation soldiers beside each canal worker, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 12], [-8, 0]], safe: [0, 21.5], names: ["Canal healer", "Water apprentice", "Old fisherman"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Yue", t: "Three canal teams are trapped between the ships and the ice. They cannot swim in armor." },
        { n: "Aang", t: "Then we pull them out of the cold. Point me at the first one." }
      ],
      done: [
        { n: "Yue", t: "They are safe, thanks to you. But Zhao's soldiers are marching on the oasis." },
        { n: "Master Pakku", t: "To the oasis. Now." }
      ] },
    { id: "oasis", type: "defend", short: "Hold the oasis", title: "Hold the Spirit Oasis",
      desc: "Stay inside the marked ring and keep Zhao's soldiers away from the Spirit Oasis until the assault ends.",
      config: { center: [0, 10], radius: 8.5, duration: 28, waves: 3, integrity: 100, label: "the oasis", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Aang, come back to the pool! The oasis needs you close.",
      enter: [
        { n: "Yue", t: "This is the heart of the North. Zhao's soldiers are coming from every side." },
        { n: "Master Pakku", t: "Stand where the water can reach you. Then bend." }
      ],
      done: [
        { n: "Yue", t: "The oasis still glows. The Moon Spirit is still with us." },
        { n: "Master Pakku", t: "For one minute, you listened to the water. Now the admiral is coming himself." }
      ] },
    { id: "zhao", type: "boss", short: "Face Admiral Zhao", title: "The confrontation",
      phases: [
        { boss: "The Moon Spirit has hidden behind a wall of ice. I will drag her out of the sky.", ally: "He is angry, and anger makes him careless. Let the water carry his fire away." },
        { boss: "When I kill the Moon, the Water Tribes will learn there is no power but the Fire Nation.", ally: "Aang! The Moon is still singing. Keep him away from the pool!" }
      ],
      done: [
        { n: "Yue", t: "He is finished. The Moon is rising again." },
        { n: "Aang", t: "The North is safe. But Zhao's fleet left the city scarred. I still need a teacher for the earth." }
      ] }
  ]
};

CHAPTER_ARCS["A lesson in patience"] = {
  optionalTalk: [
    { n: "King Bumi", t: "You are wondering why I did not just break out of my cage." },
    { n: "Aang", t: "Every single day." },
    { n: "King Bumi", t: "Because the city needed me here, not free. Waiting is a kind of action, boy." }
  ],
  hook: [
    { n: "King Bumi", t: "You waited for your moment and you took it. Now find a teacher who can teach you to wait even longer." },
    { n: "Katara", t: "We heard about a girl in Gaoling who moves stone like it is part of her. South, Aang. Before the occupation sends word." }
  ],
  beats: [
    { id: "stone", type: "trial", short: "Trial of Stone", title: "Trial of the Mountain",
      desc: "The Fire Nation sealed the lower chutes with steel gates. Wake the three earth seals with Earth (key 3) and the mountain will remember how to open.",
      enter: [
        { n: "King Bumi", t: "The Fire Nation sealed the lower chutes with steel gates. Stone remembers being stone, boy! Wake the earth seals, and the mountain will remember how to open." },
        { n: "Katara", t: "And the garrison will notice. We will be ready." }
      ],
      done: [
        { n: "King Bumi", t: "Ha! The chutes are open. Now the city can breathe. And you, boy, can still be outsmarted." },
        { n: "Katara", t: "The garrison saw that. They are already moving." }
      ] },
    { id: "clues", type: "investigate", short: "Read the clues", title: "Read the city's clues",
      desc: "Clear the guards at each marked spot, then press E to read the clue. Three clues show where the people of Omashu are hiding.",
      config: { spots: [[-11, 10], [10, 6], [0, -3]], clue: "chute marker", guards: 2, guardTypes: ["grunt", "archer"],
        texts: ["A chalk mark under the chute: 'Twenty families hiding in the grain warehouse.'", "A torn Fire Nation notice: 'All deliveries rerouted to the garrison. No exceptions.'", "Bumi's laughing note: 'The mountain opens for those who wait, and for those who planted snacks.'"] },
      enter: [
        { n: "King Bumi", t: "Before you kick down doors, look around. The city has been leaving notes for anyone patient enough to read them." },
        { n: "Katara", t: "Clues first. Then we act." }
      ],
      done: [
        { n: "Katara", t: "Twenty families in the grain warehouse. And nobody told us." },
        { n: "King Bumi", t: "People rarely announce where they hide. That is rather the point of hiding." }
      ] },
    { id: "locks", type: "sabotage", short: "Open the chutes", title: "Open the escape chutes",
      desc: "Clear the guards beside each chute lock, then press E to break it. Three locks keep the families trapped.",
      config: { spots: [[-12, 13], [12, 11], [-8, -4]], item: "chute lock", plural: "chute locks", verb: "Break", kind: "device", guards: 2, guardTypes: ["grunt", "brute"], reinforce: 2 },
      enter: [
        { n: "King Bumi", t: "Three locks hold the escape chutes shut. You hit things. The locks are things. Do you see where I am going with this?" },
        { n: "Katara", t: "I think he does, Aang. Let us move." }
      ],
      done: [
        { n: "King Bumi", t: "The chutes are open! The families are sliding out of here like happy turnips." },
        { n: "Katara", t: "The garrison captain saw the chutes open. He is calling for reinforcements." }
      ] },
    { id: "captain", type: "boss", short: "Occupation captain", title: "The confrontation",
      phases: [
        { boss: "You open one chute and think you have fought a war? The city belongs to the Fire Nation.", ally: "Wait for him to swing, then hit him where he is standing. That is earthbending in one sentence." },
        { boss: "The Fire Lord will hear about this. He will hear about all of it!", ally: "He is losing his footing. One good push and he falls." }
      ],
      done: [
        { n: "King Bumi", t: "Ha! That was a good moment. You waited for it, and you took it." },
        { n: "Katara", t: "Omashu owes you thanks. And I think I know where we find your earthbending teacher." }
      ] }
  ]
};

CHAPTER_ARCS["The blind bandit"] = {
  optionalTalk: [
    { n: "Sokka", t: "So she is blind, twelve, and just threw a man twice her size." },
    { n: "Toph", t: "I can hear you." },
    { n: "Sokka", t: "I know. I said it loudly on purpose." },
    { n: "Toph", t: "Good. Honest people are easier to trip." }
  ],
  hook: [
    { n: "Toph", t: "Fine. I will teach you. But I am not carrying your bags, and I am not calling you master." },
    { n: "Sokka", t: "Ba Sing Se is east of here. A whole city of walls and secrets. What could possibly go wrong?" }
  ],
  beats: [
    { id: "stone", type: "trial", short: "Trial of Stone", title: "Trial of the Arena Doors",
      desc: "The arena doors are sealed with old earth locks. Wake the three earth seals with Earth (key 3) and they will drop.",
      enter: [
        { n: "Toph", t: "The arena doors are sealed with old earth locks. Wake the stone seals and they will drop. And try not to stomp like a startled ostrich-horse." },
        { n: "Sokka", t: "I am just going to stand over here, where the ground is less opinionated." }
      ],
      done: [
        { n: "Toph", t: "Not bad, Twinkle Toes. You actually bent the floor instead of apologizing to it." },
        { n: "Sokka", t: "The doors are open. The whole arena is looking at us now." }
      ] },
    { id: "enforcer", type: "duel", short: "Rumble enforcer", title: "Beat the Rumble enforcer",
      desc: "Defeat the enforcer guarding the ring before the crowd loses interest.",
      config: { at: [0, 6], name: "Rumble enforcer", hp: 210, adds: 2, addTypes: ["grunt", "grunt"],
        taunt: "Nobody gets into the ring without going through me. Nobody.",
        midTaunt: "Not bad! Let us see how you like a two-on-one lesson!",
        midAlly: "Left foot, Twinkle Toes! He always leans left before he swings!" },
      enter: [
        { n: "Toph", t: "That is my first challenger. He hits like a landslide with a bad temper. Do not let him corner you." },
        { n: "Sokka", t: "He is huge. Why is everyone here huge?" }
      ],
      done: [
        { n: "Toph", t: "See? You listened with your feet. That is the first real lesson." },
        { n: "Sokka", t: "He is out cold. The crowd is chanting something. I think it is your name." }
      ] },
    { id: "runner", type: "chase", short: "Stop the runner", title: "Stop the fleeing runner",
      desc: "Hit the fleeing promoter with bending until his stamina runs out. He has the purse and two guards.",
      config: { start: [0, 4], path: [[-10, 10], [10, 8], [11, -2], [-9, -4], [0, 6]], name: "Rumble runner", hp: 110, escorts: 2, speed: 5.6, label: "Rumble runner" },
      enter: [
        { n: "Sokka", t: "One of the promoters grabbed the purse and ran! He is heading through the stalls!" },
        { n: "Toph", t: "He is loud. I can feel every step he takes. Follow me." }
      ],
      done: [
        { n: "Toph", t: "Got him. The purse is ours. The promoter is going to need a new hobby." },
        { n: "Sokka", t: "And the champion is waiting in the ring. Of course he is." }
      ] },
    { id: "champion", type: "boss", short: "Rumble champion", title: "The confrontation",
      phases: [
        { boss: "You want the belt? Come and take it out of the rock, little monk!", ally: "He is strong, but slow. When he raises the ring, jump or dodge. Do not stand there!" },
        { boss: "Nobody upstages me in my own ring! I am the champion of this canyon!", ally: "He is getting tired! Keep on him!" }
      ],
      done: [
        { n: "Toph", t: "You know what? That was fun. You do not need a teacher who is gentle. You need one who will not let you quit." },
        { n: "Sokka", t: "Is that a yes? That sounds like a yes. She is coming with us." }
      ] }
  ]
};

CHAPTER_ARCS["The crossroads"] = {
  optionalTalk: [
    { n: "Sokka", t: "How are you holding up?" },
    { n: "Katara", t: "I keep thinking about the families who did not get out. But I am glad we saved the ones we could." },
    { n: "Sokka", t: "That is the job, I guess. One family at a time." }
  ],
  hook: [
    { n: "Katara", t: "The city has fallen, but the families we saved are outside the walls. Aang is hurt. We need a safe place to hide and heal." },
    { n: "Sokka", t: "The Western Air Temple is supposed to be empty. High, hidden, and full of cliffs. Perfect for hiding from a princess." }
  ],
  beats: [
    { id: "stone", type: "trial", short: "Trial of Stone", title: "Trial of the Service Tunnel",
      desc: "The Dai Li sealed the service tunnel with stone pillars. Wake the three earth seals with Earth (key 3) to open the way to the monorail.",
      enter: [
        { n: "Katara", t: "The Dai Li sealed the service tunnel with stone pillars. Wake the earth seals and the way to the monorail opens." },
        { n: "Sokka", t: "This is a terrible plan. I love it." }
      ],
      done: [
        { n: "Katara", t: "The tunnel is open! The families are gathering." },
        { n: "Sokka", t: "And the Dai Li know we are here. Great. Good. Fine." }
      ] },
    { id: "families", type: "rescue", short: "Free families", title: "Free the families",
      desc: "Clear the Dai Li agents beside each family, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Baker", "Baker's son", "Old teacher"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Katara", t: "Dai Li agents are pulling families out of their homes. Get to them before the agents do." },
        { n: "Sokka", t: "I will mark the route to the tunnel. You get them moving." }
      ],
      done: [
        { n: "Katara", t: "They are safe. Every one of them." },
        { n: "Sokka", t: "Then let us keep them moving. The monorail tunnel is south." }
      ] },
    { id: "escort", type: "escort", short: "Reach the monorail", title: "Escort the families to the monorail",
      desc: "Keep the route clear so the families can walk to the monorail. Ambushes will strike as they move.",
      config: { start: [[-2.5, 15], [0, 13.5], [2.5, 15]], exit: [0, -5], names: ["Water Tribe mother", "Earth Kingdom clerk", "Refugee child"], allyHp: 70,
        ambushes: [{ frac: 0.4, spots: [[-8, 4], [8, 2]] }, { frac: 0.72, spots: [[-7, -3], [7, -3], [0, -7]] }] },
      enter: [
        { n: "Sokka", t: "Three families are ready to move. Ambushes are waiting along the tunnel. Keep the road clear and they will keep walking." },
        { n: "Katara", t: "Sokka and I will guide them. Aang, stay close to the back and watch for lurkers." }
      ],
      done: [
        { n: "Katara", t: "Everyone made it through. The monorail is packed and moving." },
        { n: "Sokka", t: "But Azula is standing at the station door. Nothing is ever simple." }
      ] },
    { id: "azula", type: "boss", short: "Face Azula", title: "The confrontation",
      phases: [
        { boss: "The Avatar, a traitor prince, and a city full of people who will not remember tomorrow. How perfectly tidy.", ally: "She is fast, Aang! Use water to slow her down. Do not let her get behind you." },
        { boss: "You are all so certain you are the good ones. It is almost charming.", ally: "She is winding up for something big! Dodge! I will cover you!" }
      ],
      done: [
        { n: "Katara", t: "She is gone. The city is in chaos. We have to get the others out." },
        { n: "Aang", t: "Ba Sing Se has fallen. But the families we saved are outside the walls. That has to matter." }
      ] }
  ]
};

CHAPTER_ARCS["The day of black sun"] = {
  optionalTalk: [
    { n: "Sokka", t: "You are quiet. That is my job." },
    { n: "Toph", t: "I am fine. I am always fine. ...But thanks for asking, Snoozles." },
    { n: "Sokka", t: "She said thanks. Everyone heard that, right?" }
  ],
  hook: [
    { n: "Sokka", t: "We lost the palace, but the army got out. That counts for something." },
    { n: "Toph", t: "The Western Air Temple is the meeting point. And there is a certain prince who wants to talk to you, Twinkle Toes." }
  ],
  beats: [
    { id: "flame", type: "trial", short: "Trial of Flame", title: "Trial of the Alarm Fires",
      desc: "The palace alarm pylons use old flame seals. Wake the three fire seals with Fire (key 4) to darken them before the invasion begins.",
      enter: [
        { n: "Sokka", t: "The eclipse is the whole plan. These old flame seals can knock out the palace alarm pylons before the invasion begins. Wake them with Fire. Fast!" },
        { n: "Toph", t: "An eclipse is a great time to be an earthbender. Just saying." }
      ],
      done: [
        { n: "Sokka", t: "Alarm pylons are dark. That gives us a few more minutes before anyone knows we are here." },
        { n: "Toph", t: "And the eclipse is starting. Move." }
      ] },
    { id: "winches", type: "sabotage", short: "Slash the winches", title: "Disrupt the trebuchets",
      desc: "Clear the guards at each trebuchet winch, then press E to slash it. Three winches cover the courtyard.",
      config: { spots: [[-11, 13], [11, 11], [-8, -3]], item: "trebuchet winch", plural: "trebuchet winches", verb: "Slash", kind: "device", guards: 2, guardTypes: ["grunt", "brute"], reinforce: 2 },
      enter: [
        { n: "Sokka", t: "Three trebuchets cover the courtyard. Cut the winches and our people can actually reach the gate." },
        { n: "Toph", t: "I will feel for the guards. You do the cutting." }
      ],
      done: [
        { n: "Sokka", t: "The trebuchets are dead! The courtyard is ours!" },
        { n: "Toph", t: "For about ten seconds. Here comes the palace guard." }
      ] },
    { id: "gate", type: "defend", short: "Hold the gate", title: "Hold the palace gate",
      desc: "Stay inside the marked ring and keep the palace guard from breaking through the gate until the retreat is complete.",
      config: { center: [0, 8], radius: 8.5, duration: 28, waves: 3, integrity: 100, label: "the gate", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Get back to the gate, Aang! Nobody gets left behind!",
      enter: [
        { n: "Toph", t: "This gate is the only way out for half our army. If it breaks, they are trapped." },
        { n: "Sokka", t: "Eight minutes of no firebending. We can do this for eight minutes." }
      ],
      done: [
        { n: "Sokka", t: "The gate held! For a minute I thought we would have to use my backup plan." },
        { n: "Toph", t: "You did not have a backup plan." }
      ] },
    { id: "azula", type: "boss", short: "Face Azula", title: "The confrontation",
      phases: [
        { boss: "You hold a gate while your Avatar hides behind children. The Fire Lord is not even in this palace.", ally: "Careful, Twinkle Toes. She talks to make you angry. Do not give her the fight she wants." },
        { boss: "The comet is coming. You are only postponing the inevitable.", ally: "The eclipse is nearly over! Finish this before their fire comes back!" }
      ],
      done: [
        { n: "Toph", t: "She is retreating. That gate is ours." },
        { n: "Sokka", t: "We lost the palace, but the army got out. Now we go to the Western Air Temple and figure out what comes next." }
      ] }
  ]
};

CHAPTER_ARCS["A different kind of fire"] = {
  optionalTalk: [
    { n: "Zuko", t: "You do not have to trust me yet." },
    { n: "Aang", t: "I know. But you stayed today when you could have run." },
    { n: "Zuko", t: "Running is overrated." }
  ],
  hook: [
    { n: "Zuko", t: "The comet comes in three days. My father will wait for it on the far ridge." },
    { n: "Katara", t: "Then we have three days to rest, train, and decide what kind of victory we want." }
  ],
  beats: [
    { id: "flame", type: "trial", short: "Trial of Flame", title: "Trial of the Beacon Fires",
      desc: "The temple's beacon fires signal the assassin's ship. Wake the three fire seals with Fire (key 4) and the fires will obey you instead.",
      enter: [
        { n: "Zuko", t: "The temple's beacon fires are the signal for the assassin's ship. Wake the old flame seals and the fires will obey us instead of him." },
        { n: "Katara", t: "Aang, are you sure about this?" }
      ],
      done: [
        { n: "Zuko", t: "The beacon fires are ours. The ship cannot call for help now." },
        { n: "Katara", t: "That does not mean the assassin is not already climbing the cliff." }
      ] },
    { id: "children", type: "rescue", short: "Save the children", title: "Save the temple children",
      desc: "Clear the danger beside each temple resident, then press E to guide them to the safe point inside the upper hall.",
      config: { victims: [[-11, 12], [10, 13], [-9, 1]], safe: [0, 21.5], names: ["Air acolyte", "Young student", "Temple cook"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Zuko", t: "The assassin's aim is shaking the cliffs. The children are hiding in the courtyards below." },
        { n: "Katara", t: "Get them inside the upper hall. I will keep the stones from falling on them." }
      ],
      done: [
        { n: "Katara", t: "They are all inside. Thank you, Aang." },
        { n: "Zuko", t: "He is coming. I can feel the heat before I see him." }
      ] },
    { id: "marks", type: "investigate", short: "Read the warnings", title: "Read the cliff warnings",
      desc: "Clear the scouts at each scorched mark, then press E to study it. Three clues show how the assassin attacks.",
      config: { spots: [[-11, 9], [10, 5], [0, -3]], clue: "scorched mark", guards: 2, guardTypes: ["grunt", "archer"],
        texts: ["A scorch mark across three stones: the assassin tests his aim before he fires.", "A snapped rope bridge: he cut the temple's escape route first.", "A young acolyte's note: 'When the light comes from his forehead, do not stand still.'"] },
      enter: [
        { n: "Zuko", t: "The cliff is covered in his marks. Look at them. Learn how he attacks before he arrives." },
        { n: "Aang", t: "I am looking. I am not looking forward to this." }
      ],
      done: [
        { n: "Zuko", t: "He fires in a straight line. If you are not in it, you are safe." },
        { n: "Katara", t: "Then we make sure he never has a clear line." }
      ] },
    { id: "assassin", type: "boss", short: "Combustion Man", title: "The confrontation",
      phases: [
        { boss: "A temple full of children and a traitor prince. This will take one breath.", ally: "When his forehead glows, get out of the line! Dodge sideways, not back!" },
        { boss: "I do not need to hit you. I only need to hit the mountain you are standing on.", ally: "The cliff is cracking! Keep him away from the hall!" }
      ],
      done: [
        { n: "Zuko", t: "It is over. The temple is still standing." },
        { n: "Katara", t: "You helped us, Zuko. That matters." }
      ] }
  ]
};

CHAPTER_ARCS["Sozin’s comet"] = {
  optionalTalk: [
    { n: "Zuko", t: "My father is beaten. I do not know what I feel." },
    { n: "Aang", t: "Neither do I. Maybe we get to find out together." },
    { n: "Zuko", t: "That is a strange plan." }
  ],
  hook: [
    { n: "Zuko", t: "I have to stand before my people and tell them the war is over. I do not know how to be the Fire Lord they need." },
    { n: "Katara", t: "The war ended today. Rebuilding starts tomorrow. That is a different kind of adventure, and it is ours to do." }
  ],
  beats: [
    { id: "flame", type: "trial", short: "Trial of Flame", title: "Trial of the Landing Fires",
      desc: "The comet makes every fire stronger. Wake the three flame seals with Fire (key 4) to clear the ash and light the landing fires.",
      enter: [
        { n: "Zuko", t: "The comet makes every fire ten times stronger. These old flame seals can clear the ash from the valley floor so our friends can land." },
        { n: "Katara", t: "Ozai is waiting on the far ridge. Make him come to us." }
      ],
      done: [
        { n: "Zuko", t: "The valley is clear. The landing fires are lit." },
        { n: "Katara", t: "Then this is it. Whatever we chose on the beach, we choose it again now." }
      ] },
    { id: "ridge", type: "defend", short: "Hold the ridge", title: "Hold the landing ridge",
      desc: "Stay inside the marked ring and keep Fire Nation guards away from the landing craft until everyone is on the ground.",
      config: { center: [0, 12], radius: 8.5, duration: 28, waves: 3, integrity: 100, label: "the ridge", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Aang, back to the ridge! Our friends are still landing!",
      enter: [
        { n: "Zuko", t: "Fire Nation guards are trying to reach our landing craft. If they break the ridge, our friends have no way home." },
        { n: "Katara", t: "Then the ridge holds. Together." }
      ],
      done: [
        { n: "Katara", t: "The ridge is ours. The others have landed." },
        { n: "Zuko", t: "The Phoenix Guard is right behind them." }
      ] },
    { id: "guard", type: "duel", short: "Phoenix captain", title: "Defeat the Phoenix Guard captain",
      desc: "Break the captain of the Fire Lord's guard and clear the path to Ozai.",
      config: { at: [0, 6], name: "Phoenix Guard captain", hp: 220, adds: 2, addTypes: ["grunt", "archer"],
        taunt: "The Fire Lord granted me a place at his side. I will not waste it on children.",
        midTaunt: "Burn the ridge! Let them see what the comet gives us!",
        midAlly: "He telegraphs every swing. Let him commit, then answer." },
      enter: [
        { n: "Zuko", t: "My father's personal guard. They do not retreat." },
        { n: "Katara", t: "Then we make them stop." }
      ],
      done: [
        { n: "Zuko", t: "It is done. He is not getting back up." },
        { n: "Katara", t: "The comet is almost at its peak. Aang, the ridge is yours." }
      ] },
    { id: "ozai", type: "boss", short: "Face Fire Lord Ozai", title: "The confrontation",
      phases: [
        { boss: "The last Air Nomad. The last Avatar. How convenient that you arrived to watch everything end.", ally: "Do not match his strength. Outlast him! He burns brighter when he is angry." },
        { boss: "I am the Phoenix King. I do not lose. I burn what refuses to kneel.", ally: "Aang! The comet is passing! Hold on a little longer!" }
      ],
      done: [
        { n: "Zuko", t: "It is over. The war is over." },
        { n: "Katara", t: "You did it without becoming him." }
      ] }
  ]
};

CHAPTER_ARCS["After the silence"] = {
  optionalTalk: [
    { n: "Katara", t: "You miss being needed." },
    { n: "Aang", t: "I miss knowing what to do next. But I like the quiet." },
    { n: "Katara", t: "Then we build the next thing together. Starting with this road." }
  ],
  hook: [
    { n: "Katara", t: "The supply road is open. Next is the bridge across the gorge, where two nations have to learn to share a single span." },
    { n: "Aang", t: "An original adventure, Sokka called it. No comet, no prophecy. Just people learning to trust a road." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Dust Road",
      desc: "Wake the three wind seals with Air (key 1) to clear the dust and rubble from the supply road.",
      enter: [
        { n: "Katara", t: "The war is over, but this road is still buried. Wake the wind seals and clear the way for the grain carts." },
        { n: "Sokka", t: "And check the bridge. My bridge. I have been waiting to say that." }
      ],
      done: [
        { n: "Sokka", t: "The road is clear! Grain is moving again." },
        { n: "Katara", t: "And I see smoke from the bridge. Someone is attacking it." }
      ] },
    { id: "builders", type: "rescue", short: "Rescue builders", title: "Rescue the bridge builders",
      desc: "Clear the renegades beside each worker, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Bridge builder", "Grain farmer", "Carpenter"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Sokka", t: "Renegade soldiers are shaking down the bridge crew. Get them out of there." },
        { n: "Katara", t: "We will keep the road open behind you." }
      ],
      done: [
        { n: "Sokka", t: "Everyone is accounted for. That is a phrase I like saying." },
        { n: "Katara", t: "The renegades took the barricades. They are planning to hold the road." }
      ] },
    { id: "barricades", type: "sabotage", short: "Dismantle barricades", title: "Dismantle the barricades",
      desc: "Clear the renegades beside each barricade, then press E to tear it apart. Three barricades block the road.",
      config: { spots: [[-11, 13], [11, 10], [-8, -3]], item: "raid barricade", plural: "raid barricades", verb: "Dismantle", kind: "device", guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2 },
      enter: [
        { n: "Katara", t: "They blocked the road with stolen carts and spikes. Tear them apart and the village can reach the market again." },
        { n: "Sokka", t: "I will mark the weak points. Engineering is mostly pointing at weak points." }
      ],
      done: [
        { n: "Sokka", t: "The barricades are scrap. That is the good news." },
        { n: "Katara", t: "The bad news is that their captain is coming to see what happened." }
      ] },
    { id: "captain", type: "boss", short: "Renegade captain", title: "The confrontation",
      phases: [
        { boss: "Peace? Peace is what they call it while the rest of us starve with our swords still sharp.", ally: "He is angry because he has nothing left to fight for. Do not let him take it out on the village." },
        { boss: "I was somebody when there was a war. What am I now?", ally: "He is slowing down! Give him one last push!" }
      ],
      done: [
        { n: "Katara", t: "The road is open. And the village is safe." },
        { n: "Aang", t: "No comet, no war. Just people who lost their way and needed someone to show them another one." }
      ] }
  ]
};

CHAPTER_ARCS["Bridges between nations"] = {
  optionalTalk: [
    { n: "Toph", t: "You built a whole bridge and did not even hit anyone with it." },
    { n: "Sokka", t: "I know. I am as surprised as you are." },
    { n: "Toph", t: "Next time, let me check the foundations before you name it." }
  ],
  hook: [
    { n: "Sokka", t: "The bridge is open. Trade can move again, and nobody had to burn anything." },
    { n: "Toph", t: "One more stop. An old Air sanctuary in the hills. Somebody is living there who should not be." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Gorge Winds",
      desc: "The gorge winds are tearing the bridge work apart. Wake the three wind seals with Air (key 1) to steady the air.",
      enter: [
        { n: "Sokka", t: "The bridge span is solid, but the gorge winds are tearing the work apart. Wake the wind seals and the air will calm down enough for the cranes." },
        { n: "Toph", t: "I will check the foundations. My feet are a better inspector than your speech." }
      ],
      done: [
        { n: "Toph", t: "The wind is steady. The span is safe." },
        { n: "Sokka", t: "Mostly safe. Safe-ish. Let us go with safe." }
      ] },
    { id: "winches", type: "sabotage", short: "Smuggler winches", title: "Disable the smuggler winches",
      desc: "Clear the smugglers beside each winch, then press E to sabotage it. Three winches haul weapons across the gorge.",
      config: { spots: [[-11, 12], [11, 11], [-8, -3]], item: "smuggler winch", plural: "smuggler winches", verb: "Sabotage", kind: "device", guards: 2, guardTypes: ["grunt", "brute"], reinforce: 2 },
      enter: [
        { n: "Sokka", t: "Smugglers rigged three winches to haul weapons across the gorge at night. Cut them before they move the next crate." },
        { n: "Toph", t: "They know we are here. Listen." }
      ],
      done: [
        { n: "Sokka", t: "Winches are dead. They will not lift a crate of apples now." },
        { n: "Toph", t: "Good. The workers are ready to cross." }
      ] },
    { id: "workers", type: "escort", short: "Workers across", title: "Bring the workers across the gorge",
      desc: "Keep the bridge route clear so the three workers can cross. Smugglers will ambush them along the span.",
      config: { start: [[-2.5, 15], [0, 13.5], [2.5, 15]], exit: [0, -5], names: ["Mason", "Stone cutter", "Crane operator"], allyHp: 70,
        ambushes: [{ frac: 0.4, spots: [[-8, 4], [8, 2]] }, { frac: 0.72, spots: [[-7, -3], [7, -3], [0, -7]] }] },
      enter: [
        { n: "Sokka", t: "The workers are crossing now. Smugglers are hiding along the span. Make sure the road stays open." },
        { n: "Toph", t: "I will feel them coming before you see them." }
      ],
      done: [
        { n: "Sokka", t: "Every worker is across! The bridge is officially a bridge!" },
        { n: "Toph", t: "And its owner is waiting at the far end with a very large axe." }
      ] },
    { id: "smuggler", type: "boss", short: "Arms smuggler", title: "The confrontation",
      phases: [
        { boss: "You want a new world? New worlds are expensive. Somebody has to pay for them.", ally: "He is big, but his footwork is terrible. Stay behind him and keep bending!" },
        { boss: "Peace is bad for business, and I am a businessman.", ally: "He is stumbling! One more good hit and he is off the bridge." }
      ],
      done: [
        { n: "Sokka", t: "The bridge is ours. And the workers are already planning the next one." },
        { n: "Aang", t: "Every road like this is a small promise. I want to keep making them." }
      ] }
  ]
};

CHAPTER_ARCS["A new dawn"] = {
  optionalTalk: [
    { n: "Toph", t: "You know, I never had a school." },
    { n: "Aang", t: "Do you want one?" },
    { n: "Toph", t: "No. But I like knowing you are building one for people who need it." }
  ],
  hook: [
    { n: "Katara", t: "The sanctuary doors are open, and the first students are walking in. Whatever comes next, this place will still be here." },
    { n: "Aang", t: "It is not a monument. It is a promise that anyone can learn. I think that is the legacy I want to leave." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Sealed Doors",
      desc: "The sanctuary doors are jammed with old stone and dust. Wake the three wind seals with Air (key 1) to clear the halls.",
      enter: [
        { n: "Toph", t: "The sanctuary doors are jammed with old stone and the wind cannot get through. Wake the wind seals and air will clear out the dust." },
        { n: "Katara", t: "The first students are waiting at the foot of the hill." }
      ],
      done: [
        { n: "Katara", t: "The doors are open! You can feel the wind moving through the halls again." },
        { n: "Toph", t: "And the warband can feel it too. Here they come." }
      ] },
    { id: "pilgrims", type: "rescue", short: "Save the pilgrims", title: "Save the pilgrims",
      desc: "Clear the warband fighters beside each pilgrim, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Young student", "Air acolyte", "Old pilgrim"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Toph", t: "The warband is grabbing anyone who came to see the sanctuary. Get them behind the wall." },
        { n: "Katara", t: "I will hold the path open. Go." }
      ],
      done: [
        { n: "Toph", t: "They are safe. Scared, but safe." },
        { n: "Katara", t: "The warband is heading for the gate. They want to take the sanctuary before it can open." }
      ] },
    { id: "gate", type: "defend", short: "Hold the gate", title: "Hold the sanctuary gate",
      desc: "Stay inside the marked ring and keep the warband from breaking through the sanctuary gate until the attack ends.",
      config: { center: [0, 12], radius: 8.5, duration: 28, waves: 3, integrity: 100, label: "the gate", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Twinkle Toes! Back to the gate! I cannot hold it alone!",
      enter: [
        { n: "Katara", t: "This gate is the only thing between the warband and the children inside." },
        { n: "Toph", t: "Stand your ground. The floor will do the rest." }
      ],
      done: [
        { n: "Toph", t: "The gate held. Their leader is coming through the smoke himself." },
        { n: "Katara", t: "Then this ends here." }
      ] },
    { id: "leader", type: "boss", short: "Warband leader", title: "The confrontation",
      phases: [
        { boss: "This is the only home we have left. You are not taking it to build a school for people who never fought.", ally: "He is fighting for a roof. That does not make him right, but he is not going to back down easy." },
        { boss: "Take the temple, then. See what is left of it when we are done.", ally: "Aang! Show him there is another way to win!" }
      ],
      done: [
        { n: "Toph", t: "He is down. And the temple is still standing." },
        { n: "Katara", t: "The first students are at the door. They are waiting for you." }
      ] }
  ]
};

CHAPTER_ARCS["Welcome to Republic City"] = {
  optionalTalk: [
    { n: "Tenzin", t: "You handled that with more restraint than I expected." },
    { n: "Korra", t: "Do not sound so surprised." },
    { n: "Tenzin", t: "I am not surprised. I am... cautiously optimistic." }
  ],
  hook: [
    { n: "Mako", t: "The triads are quiet for now, but the Equalists are handing out flyers in the pro-bending district." },
    { n: "Tenzin", t: "A rally is planned at the arena. Korra, you wanted to see the real city. This is it." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Market Lane",
      desc: "The triads sealed the market lane with stolen barricades. Wake the three wind seals with Air (key 1) to clear a path.",
      enter: [
        { n: "Tenzin", t: "The triads sealed the market lane with stolen barricades. The wind seals are old Air Nomad markers. Wake them, and air itself will clear the passage." },
        { n: "Mako", t: "I have eyes on the shopkeepers. Make it quick." }
      ],
      done: [
        { n: "Mako", t: "The lane is clear! The triads are falling back toward their hideout." },
        { n: "Tenzin", t: "Then we follow. Carefully, Korra." }
      ] },
    { id: "trail", type: "investigate", short: "Read the trail", title: "Read the triad trail",
      desc: "Clear the triads at each marker, then press E to examine it. Three clues reveal where the triads get their equipment.",
      config: { spots: [[-11, 10], [10, 7], [0, -3]], clue: "street clue", guards: 2, guardTypes: ["grunt", "archer"],
        texts: ["A triad ledger: protection payments, with a second column marked 'E' for equipment.", "A witness mark on a shutter: 'They meet behind the noodle shop at dusk.'", "A child's chalk drawing of a masked speaker on a crate, handing out flyers."] },
      enter: [
        { n: "Mako", t: "Before we kick in doors, let us look at what they left behind." },
        { n: "Tenzin", t: "Patience, Korra. A clue is worth ten broken doors." }
      ],
      done: [
        { n: "Mako", t: "So the triads are not just shaking down shops. They are moving crates for someone bigger." },
        { n: "Tenzin", t: "A masked speaker and a crate of Equalist equipment. The trail leads to the docks." }
      ] },
    { id: "bagman", type: "chase", short: "Catch the bagman", title: "Catch the triad bagman",
      desc: "Hit the fleeing bagman with bending until his stamina runs out. He has the ledger and two guards.",
      config: { start: [0, 8], path: [[-10, 12], [10, 10], [11, -2], [-9, -4], [0, 4]], name: "Triad bagman", hp: 110, escorts: 2, speed: 5.6, label: "Bagman" },
      enter: [
        { n: "Mako", t: "There is their bagman, and he is running for the docks! I will keep the thugs off your back." },
        { n: "Tenzin", t: "Air is not about force, Korra. It is about finding the path." }
      ],
      done: [
        { n: "Mako", t: "Got him! Look at this ledger." },
        { n: "Tenzin", t: "It names their enforcer and where he hides. The shops are counting on us." }
      ] },
    { id: "enforcer", type: "boss", short: "Triad enforcer", title: "The confrontation",
      phases: [
        { boss: "The Avatar. In our city. Boys, this is going to be a very good week.", ally: "Do not meet his strength head-on. Step with his attack, then answer." },
        { boss: "Nobody pushes the Triple Threats around, not even a kid with glowing eyes.", ally: "He is rattled! Keep the pressure on!" }
      ],
      done: [
        { n: "Tenzin", t: "It is over. The shopkeepers are safe." },
        { n: "Mako", t: "I have to admit, you are not what I expected." }
      ] }
  ]
};

CHAPTER_ARCS["A city divided"] = {
  optionalTalk: [
    { n: "Bolin", t: "You know, for someone who just fought a chi-blocker, you look great." },
    { n: "Mako", t: "Bolin." },
    { n: "Bolin", t: "What? I am being supportive." },
    { n: "Korra", t: "I like him. He is honest." }
  ],
  hook: [
    { n: "Mako", t: "The arena is safe, but Amon is calling for a rally at the waterfront." },
    { n: "Bolin", t: "That sounds like a trap with a stage. Please be careful, Korra." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Arena Vents",
      desc: "The Equalists jammed the arena tunnels with debris. Wake the three wind seals with Air (key 1) to clear the vents and open the escape route.",
      enter: [
        { n: "Mako", t: "Equalists jammed the arena tunnels with debris. The old air vents can clear them if you wake the wind seals. I will cover the door." },
        { n: "Bolin", t: "Also, please hurry. I am not great with crowds that are on fire." }
      ],
      done: [
        { n: "Bolin", t: "The vents are open! People are getting out through the tunnels!" },
        { n: "Mako", t: "Korra, the Equalists are dragging people out of the stands. We have to get them free." }
      ] },
    { id: "fans", type: "rescue", short: "Free the fans", title: "Free the trapped fans",
      desc: "Clear the Equalists beside each fan, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Arena fan", "Arena usher", "Young waterbender"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Bolin", t: "Some fans are stuck behind the barricades. They are scared and the Equalists are not gentle." },
        { n: "Mako", t: "Get them out through the tunnels. We will hold the ring." }
      ],
      done: [
        { n: "Bolin", t: "They are safe! That is the whole lower stand." },
        { n: "Mako", t: "Their chi-blocker captain is calling the retreat. Do not let him leave with the ring." }
      ] },
    { id: "captain", type: "duel", short: "Chi-blocker captain", title: "Defeat the chi-blocker captain",
      desc: "Defeat the Equalist captain and his guards before he can slip away with the arena.",
      config: { at: [0, 5], name: "Chi-blocker captain", hp: 215, adds: 2, addTypes: ["grunt", "archer"],
        taunt: "Bending is a crutch. Let me show you how easy you are without it.",
        midTaunt: "You still do not understand. We are not here to fight you. We are here to replace you.",
        midAlly: "He closes distance fast. Keep moving and do not let him touch you." },
      enter: [
        { n: "Mako", t: "He is the one who trained the squad at the rally. Take him down and the rest will scatter." },
        { n: "Bolin", t: "No pressure, Korra. Just the whole arena watching." }
      ],
      done: [
        { n: "Mako", t: "Captain is down. The Equalists are falling back." },
        { n: "Bolin", t: "Uh, guys? Their lieutenant is still in the ring." }
      ] },
    { id: "lieutenant", type: "boss", short: "Equalist lieutenant", title: "The confrontation",
      phases: [
        { boss: "The Avatar in the ring. The Equalists could not have planned a better symbol.", ally: "Stay mobile! He wants you angry, so he can bait you into his wires." },
        { boss: "This city is done being ruled by people who were born with power.", ally: "You can do this, Korra! We are right here with you!" }
      ],
      done: [
        { n: "Mako", t: "It is over. The arena is safe." },
        { n: "Bolin", t: "And the crowd is cheering. I think that counts as a win." }
      ] }
  ]
};

CHAPTER_ARCS["The voice of fear"] = {
  optionalTalk: [
    { n: "Tenzin", t: "You are shaking." },
    { n: "Korra", t: "I am angry." },
    { n: "Tenzin", t: "Both can be true. Just do not let either one drive the next step." },
    { n: "Korra", t: "I will try. That is all I can promise." }
  ],
  hook: [
    { n: "Tenzin", t: "Amon is exposed, but the Equalists are not finished. The city is still divided." },
    { n: "Korra", t: "Then I will keep showing up until it is not. Starting with the South. My parents need me." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Sound Towers",
      desc: "Amon's rally has blocked the waterfront with speaker towers. Wake the three wind seals with Air (key 1) to scatter the sound.",
      enter: [
        { n: "Tenzin", t: "Amon's rally has blocked the waterfront with speaker towers. The air seals can scatter the sound if you wake them. It will buy us room to move." },
        { n: "Mako", t: "And keep the crowd from panicking. I will handle the exits." }
      ],
      done: [
        { n: "Mako", t: "The towers are down! People are listening to each other again." },
        { n: "Tenzin", t: "But Amon is not finished. He is coming for you, Korra." }
      ] },
    { id: "towers", type: "sabotage", short: "Silence the rally", title: "Disrupt the rally towers",
      desc: "Clear the Equalists beside each speaker tower, then press E to topple it. Three towers still amplify Amon's voice.",
      config: { spots: [[-11, 12], [11, 10], [-8, -3]], item: "speaker tower", plural: "speaker towers", verb: "Topple", kind: "device", guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2 },
      enter: [
        { n: "Tenzin", t: "Three speaker towers still amplify his voice. Silence them and the crowd will see him clearly." },
        { n: "Korra", t: "Gladly." }
      ],
      done: [
        { n: "Tenzin", t: "The last tower is down. The rally is breaking apart." },
        { n: "Mako", t: "Korra... he is here." }
      ] },
    { id: "courier", type: "chase", short: "Follow the courier", title: "Follow the masked courier",
      desc: "Hit the masked courier with bending until their stamina runs out. Two guards cover the escape.",
      config: { start: [0, 8], path: [[-10, 12], [10, 10], [11, -2], [-9, -4], [0, 4]], name: "Masked courier", hp: 110, escorts: 2, speed: 5.8, label: "Courier" },
      enter: [
        { n: "Mako", t: "A masked courier just took Amon's orders and ran! Follow him!" },
        { n: "Tenzin", t: "Do not lose sight of him, Korra." }
      ],
      done: [
        { n: "Mako", t: "Got him. These orders say to meet Amon at the pier." },
        { n: "Tenzin", t: "Then the pier is where this ends." }
      ] },
    { id: "amon", type: "boss", short: "Face Amon", title: "The confrontation",
      phases: [
        { boss: "I was not born with power. I took it, piece by piece, until I could stand in front of an Avatar and be unafraid.", ally: "You are more than your bending, Korra. Remember that when he tries to take it." },
        { boss: "You cannot stop an idea by bending at it, child.", ally: "Stay with me, Korra! You are still you!" }
      ],
      done: [
        { n: "Tenzin", t: "He is gone. The city is breathing again." },
        { n: "Korra", t: "He took my bending and I still got up. I did not know I could do that." }
      ] }
  ]
};

CHAPTER_ARCS["The southern lights"] = {
  optionalTalk: [
    { n: "Tenzin", t: "Your uncle speaks of the spirits beautifully. It is his favorite thing to talk about." },
    { n: "Korra", t: "That is not a compliment." },
    { n: "Tenzin", t: "No. It is an observation." }
  ],
  hook: [
    { n: "Tenzin", t: "The southern portal is open. That is a door ten thousand years closed, Korra." },
    { n: "Korra", t: "Then I should see what is on the other side. If my uncle will not tell me the truth, the spirits might." }
  ],
  beats: [
    { id: "tide", type: "trial", short: "Trial of Tide", title: "Trial of the Frozen Bay",
      desc: "The spirits have stirred the bay into ice and fog. Wake the three tide seals with Water (key 2) to calm the harbor.",
      enter: [
        { n: "Tenzin", t: "The spirits have stirred the bay into ice and fog. The tide seals can calm the water. Wake them, and the harbor will be safe enough to cross." },
        { n: "Unalaq", t: "Listen to the water, niece. It is trying to tell you something." }
      ],
      done: [
        { n: "Unalaq", t: "The bay is calm. The spirits are listening now." },
        { n: "Tenzin", t: "That was well done. But I do not trust how pleased he looks." }
      ] },
    { id: "signs", type: "investigate", short: "Study spirit signs", title: "Study the spirit signs",
      desc: "Clear the wild spirits at each sign, then press E to study it. Three signs point toward the north.",
      config: { spots: [[-11, 10], [10, 6], [0, -3]], clue: "spirit sign", guards: 2, guardTypes: ["grunt", "archer"],
        texts: ["Frost patterns on the ice: a circle of light with a break in it, as if a door were forced open.", "An old carving: two spirits, one dark and one bright, circling without touching.", "A shore mark: boats dragged north, not south, away from the village."] },
      enter: [
        { n: "Unalaq", t: "The spirits leave signs for those who watch. Read them before you decide what they mean." },
        { n: "Tenzin", t: "And read them carefully. Signs can be arranged to tell a story." }
      ],
      done: [
        { n: "Tenzin", t: "A door forced open. Boats taken north. This is not random anger." },
        { n: "Korra", t: "Uncle, what is at the north pole?" }
      ] },
    { id: "village", type: "rescue", short: "Save the village", title: "Save the fishing village",
      desc: "Clear the danger beside each villager, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Fisherman", "Elder", "Child"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Tenzin", t: "Spirits are pulling the fishing boats apart. The villagers on the ice are in danger." },
        { n: "Korra", t: "Then we get them off the ice. Now." }
      ],
      done: [
        { n: "Tenzin", t: "The villagers are safe. But the spirits are still circling." },
        { n: "Unalaq", t: "They are waiting for someone who will listen. Go to them, niece." }
      ] },
    { id: "guardian", type: "boss", short: "Angered guardian", title: "The confrontation",
      phases: [
        { boss: "You walk into sacred places with boots on. You are all the same, in the end. You take.", ally: "It is not cruel, Korra. It is hurt. Show it that you can be gentle." },
        { boss: "You cannot force balance. You can only stop fighting it.", ally: "Do not destroy it, Korra! Listen!" }
      ],
      done: [
        { n: "Tenzin", t: "It is calm. The lights are steady again." },
        { n: "Unalaq", t: "You have a gift, Korra. The spirits will remember you." }
      ] }
  ]
};

CHAPTER_ARCS["Between worlds"] = {
  optionalTalk: [
    { n: "Jinora", t: "You are not afraid of this place anymore." },
    { n: "Korra", t: "I am terrified. But I am still walking." },
    { n: "Jinora", t: "That is what courage is. I read it in a book." }
  ],
  hook: [
    { n: "Jinora", t: "The Tree of Time is close. I can feel it pulling at the sky." },
    { n: "Korra", t: "Then we reach it before Harmonic Convergence ends. And before my uncle does." }
  ],
  beats: [
    { id: "tide", type: "trial", short: "Trial of Tide", title: "Trial of Still Water",
      desc: "Wake the three water seals with Water (key 2) to steady your heart in the spirit world.",
      enter: [
        { n: "Jinora", t: "The spirit world responds to what we bring into it. These old water seals are not a test. They are a way to steady your heart. Wake them gently." },
        { n: "Korra", t: "I feel like the ground is watching me." }
      ],
      done: [
        { n: "Jinora", t: "Do you feel that? The air is softer now." },
        { n: "Korra", t: "I feel like something is about to happen." }
      ] },
    { id: "echoes", type: "investigate", short: "Read echoes", title: "Read the spirit echoes",
      desc: "Clear the dark spirits at each echo, then press E to listen. Three echoes remember the first Avatar.",
      config: { spots: [[-11, 10], [10, 7], [0, -3]], clue: "spirit echo", guards: 2, guardTypes: ["grunt", "archer"],
        texts: ["A memory of Wan: a boy on a wall, holding fire for people who were not supposed to matter.", "A memory of Raava: a ribbon of light circling a human who had no idea what he had agreed to.", "A memory of the first convergence: the sky opening, and two great spirits choosing a world to fight over."] },
      enter: [
        { n: "Jinora", t: "The memories here are not ours, but they were left for someone like you. Look closely." },
        { n: "Korra", t: "I will look. I cannot promise I will understand." }
      ],
      done: [
        { n: "Jinora", t: "Now you know what the Avatar was before it was a title." },
        { n: "Korra", t: "Wan was just a person. A stubborn one." }
      ] },
    { id: "shadow", type: "chase", short: "Catch the shadow", title: "Catch the fleeing shadow",
      desc: "Hit the fleeing shadow with bending until its stamina runs out. Two dark spirits guard it.",
      config: { start: [0, 8], path: [[-10, 12], [10, 10], [11, -2], [-9, -4], [0, 4]], name: "Fleeing shadow", hp: 120, escorts: 2, speed: 5.4, label: "Shadow" },
      enter: [
        { n: "Korra", t: "Something is running from us. I want to know what it is hiding." },
        { n: "Jinora", t: "It is afraid. Do not chase it with anger." }
      ],
      done: [
        { n: "Jinora", t: "It stopped. It is only a small spirit, frightened of the dark." },
        { n: "Korra", t: "Then whatever frightened it is still out there." }
      ] },
    { id: "dark", type: "boss", short: "Dark spirit", title: "The confrontation",
      phases: [
        { boss: "You carry a light that is older than your name. Put it down, and this world will be quiet at last.", ally: "Do not fight its darkness. Show it your light!" },
        { boss: "Darkness is not the absence of light. It is what light leaves behind.", ally: "Korra, it is weakening! Hold on!" }
      ],
      done: [
        { n: "Jinora", t: "It is gone. The way to the Tree of Time is clear." },
        { n: "Korra", t: "Unalaq wants to free Vaatu. I think I finally understand why we have to stop him." }
      ] }
  ]
};

CHAPTER_ARCS["Harmonic convergence"] = {
  optionalTalk: [
    { n: "Jinora", t: "You are quiet." },
    { n: "Korra", t: "I am listening for something that is not there anymore." },
    { n: "Jinora", t: "Then listen for what is here. The world is still here. We are still here." }
  ],
  hook: [
    { n: "Jinora", t: "You lost the past Avatars, but you chose to keep the portals open. That is a new kind of balance, Korra." },
    { n: "Tenzin", t: "A new Air Nation is growing in the Earth Kingdom. They will need an Avatar who knows how to begin again." }
  ],
  beats: [
    { id: "tide", type: "trial", short: "Trial of Tide", title: "Trial of the Bending Water",
      desc: "The convergence is bending the water around the Tree of Time. Wake the three tide seals with Water (key 2) to hold it steady.",
      enter: [
        { n: "Jinora", t: "The convergence is bending the water around the Tree of Time. The tide seals can hold it steady for a little while. Wake them!" },
        { n: "Tenzin", t: "The White Lotus is still out there. We will hold the ridge." }
      ],
      done: [
        { n: "Jinora", t: "The water is steady! The path to the tree is open." },
        { n: "Tenzin", t: "But the White Lotus sentries are caught in the collapse." }
      ] },
    { id: "lotus", type: "rescue", short: "Rescue the Lotus", title: "Rescue the White Lotus sentries",
      desc: "Clear the dark spirits beside each sentry, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Lotus sentry", "Lotus healer", "Old master"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Jinora", t: "They are trapped under the stones and trying to hold the gate. Help them!" },
        { n: "Korra", t: "I am coming. Tell them to hold on." }
      ],
      done: [
        { n: "Jinora", t: "They are safe. Every one." },
        { n: "Tenzin", t: "Now the Tree of Time. Unalaq is already there." }
      ] },
    { id: "tree", type: "defend", short: "Hold the tree", title: "Hold the Tree of Time",
      desc: "Stay inside the marked ring and stop Vaatu's shadows from reaching the tree until Korra can face Unalaq.",
      config: { center: [0, 10], radius: 8.5, duration: 28, waves: 3, integrity: 100, label: "the tree", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Korra, come back to the tree! We cannot lose it now!",
      enter: [
        { n: "Jinora", t: "Vaatu's shadows are coming for the tree. We must hold until Korra reaches the light." },
        { n: "Tenzin", t: "Stand firm. A thousand generations stand with you." }
      ],
      done: [
        { n: "Jinora", t: "The tree is holding! I can feel Raava reaching for you." },
        { n: "Tenzin", t: "Unalaq is coming himself." }
      ] },
    { id: "unalaq", type: "boss", short: "Unalaq & Vaatu", title: "The confrontation",
      phases: [
        { boss: "You defend a world that has already discarded you, niece. I am giving it something to believe in.", ally: "He is not lying. He believes he is saving the world. Show him what he is breaking." },
        { boss: "Darkness does not need to win. It only needs to be equal.", ally: "The light is still there, Korra. It is waiting to be found!" }
      ],
      done: [
        { n: "Jinora", t: "The convergence is passing. The portals are open." },
        { n: "Korra", t: "I lost them. All the Avatars before me. I cannot hear them anymore." }
      ] }
  ]
};

CHAPTER_ARCS["Winds of change"] = {
  optionalTalk: [
    { n: "Tenzin", t: "You were patient with the new airbenders." },
    { n: "Korra", t: "I know what it is like to be told what you are before you get to decide." },
    { n: "Tenzin", t: "Yes. I think you do." }
  ],
  hook: [
    { n: "Tenzin", t: "The new airbenders need a home, and the world needs them. But Zaheer is still free." },
    { n: "Kai", t: "A metal city called Zaofu is next. Suyin Beifong has asked for you. She says the Red Lotus is moving." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Brush Path",
      desc: "Wake the three wind seals with Air (key 1) to part the brush and open a path to the bandit camp.",
      enter: [
        { n: "Tenzin", t: "The bandits are holding the airbenders in a camp beyond the trees. The wind seals can part the brush and open a path. Wake them." },
        { n: "Kai", t: "I know this place. There is a back gate behind the old shrine." }
      ],
      done: [
        { n: "Kai", t: "The path is open! I can see the cages!" },
        { n: "Tenzin", t: "Then we move quickly. Quietly if we can." }
      ] },
    { id: "cages", type: "rescue", short: "Free airbenders", title: "Free the captured airbenders",
      desc: "Clear the bandits beside each cage, then press E to free the airbender inside. Three cages hold new airbenders.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["New airbender", "Young acolyte", "Air student"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Kai", t: "They are locked in cages and the guards are right there. I can pick the locks if you clear the guards." },
        { n: "Tenzin", t: "Free them. They are not fighters." }
      ],
      done: [
        { n: "Kai", t: "That is all of them! They are heading for the trees." },
        { n: "Tenzin", t: "One of their leaders ran for the supply wagons. If he reaches the pass, he will warn the others." }
      ] },
    { id: "runner", type: "chase", short: "Catch the runner", title: "Catch the bandit runner",
      desc: "Hit the fleeing bandit with bending until his stamina runs out. Two guards cover his escape.",
      config: { start: [0, 8], path: [[-10, 12], [10, 10], [11, -2], [-9, -4], [0, 4]], name: "Bandit runner", hp: 110, escorts: 2, speed: 5.6, label: "Bandit runner" },
      enter: [
        { n: "Kai", t: "There he goes! Fast little guy, is he not?" },
        { n: "Tenzin", t: "Korra, air is about momentum. Do not let him turn clear of you." }
      ],
      done: [
        { n: "Kai", t: "Got him! He says their lieutenant is waiting at the camp gate." },
        { n: "Tenzin", t: "Then let us not keep him waiting." }
      ] },
    { id: "leader", type: "boss", short: "Bandit leader", title: "The confrontation",
      phases: [
        { boss: "The airbenders are merchandise, Avatar. Everything is, if you are honest about it.", ally: "These people have just discovered what they can be. Do not let him teach them they are only things." },
        { boss: "Chaos is not the absence of order. It is what order was hiding.", ally: "He is off balance! Now, Korra!" }
      ],
      done: [
        { n: "Tenzin", t: "The camp is ours. The new airbenders are free." },
        { n: "Kai", t: "So... what happens now?" }
      ] }
  ]
};

CHAPTER_ARCS["The metal clan"] = {
  optionalTalk: [
    { n: "Bolin", t: "Lavabending is weird, right? I mean, it is rock, but hot." },
    { n: "Suyin", t: "It is a gift, Bolin. You will learn to use it." },
    { n: "Bolin", t: "See, this is why I like it here." }
  ],
  hook: [
    { n: "Suyin", t: "Zaofu is safe tonight. But Zaheer will not stop with one failed attack." },
    { n: "Korra", t: "Then I will be ready. And so will the Air Nation." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Dome Vents",
      desc: "The Red Lotus sealed the dome vents with debris. Wake the three wind seals with Air (key 1) to clear the paths between the domes.",
      enter: [
        { n: "Suyin", t: "The Red Lotus sealed the dome vents with debris. Wake the wind seals and the air will clear the paths between the domes." },
        { n: "Bolin", t: "And if the vents open, the evacuation can keep moving. Got it." }
      ],
      done: [
        { n: "Suyin", t: "The vents are open. The city can breathe." },
        { n: "Bolin", t: "And look who showed up to ruin the party." }
      ] },
    { id: "charges", type: "sabotage", short: "Breach charges", title: "Disrupt the breach charges",
      desc: "Clear the Red Lotus beside each charge, then press E to disarm it. Three charges threaten the outer dome supports.",
      config: { spots: [[-11, 12], [11, 10], [-8, -3]], item: "breach charge", plural: "breach charges", verb: "Disarm", kind: "device", guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2 },
      enter: [
        { n: "Suyin", t: "The Red Lotus has planted charges along the outer dome supports. Disarm them before they bring the wall down." },
        { n: "Bolin", t: "Disarm the charges. I will try not to think about what happens if we fail." }
      ],
      done: [
        { n: "Suyin", t: "The charges are dead. You just saved a hundred homes." },
        { n: "Bolin", t: "The outer ring is evacuating. They need cover!" }
      ] },
    { id: "evacuate", type: "escort", short: "Evacuate the ring", title: "Evacuate the outer ring",
      desc: "Keep the route clear so the three families reach the inner dome. Red Lotus scouts will ambush them along the way.",
      config: { start: [[-2.5, 15], [0, 13.5], [2.5, 15]], exit: [0, -5], names: ["Zaofu family", "Dome engineer", "Elder"], allyHp: 72,
        ambushes: [{ frac: 0.4, spots: [[-8, 4], [8, 2]] }, { frac: 0.72, spots: [[-7, -3], [7, -3], [0, -7]] }] },
      enter: [
        { n: "Suyin", t: "The families are moving to the inner domes. Red Lotus scouts are along the route." },
        { n: "Bolin", t: "We have got this. Right? We have got this." }
      ],
      done: [
        { n: "Suyin", t: "Everyone is inside the inner dome. The outer ring is empty." },
        { n: "Bolin", t: "Except for the infiltrator. He is waiting at the gate." }
      ] },
    { id: "infiltrator", type: "boss", short: "Lotus infiltrator", title: "The confrontation",
      phases: [
        { boss: "The Avatar walks into our trap and calls it a rescue. You are not the first to be this brave, and you will not be the last to be this wrong.", ally: "He moves like he has already won. Make him wrong." },
        { boss: "The Red Lotus does not retreat. It relocates.", ally: "He is on the ropes! Let us finish this!" }
      ],
      done: [
        { n: "Suyin", t: "The city is safe. You were right to come, Korra." },
        { n: "Korra", t: "Zaheer is still out there. And now he has a reason to come after all of you." }
      ] }
  ]
};

CHAPTER_ARCS["Venom of the Red Lotus"] = {
  optionalTalk: [
    { n: "Jinora", t: "You are in pain." },
    { n: "Korra", t: "Yes." },
    { n: "Jinora", t: "Do you want me to stay?" },
    { n: "Korra", t: "Yes. Please." }
  ],
  hook: [
    { n: "Tenzin", t: "The airbenders are safe, and the Red Lotus is broken. But the poison has left its mark on you, Korra." },
    { n: "Jinora", t: "Rest. The world can wait a little while. We will be here when you wake." }
  ],
  beats: [
    { id: "wind", type: "trial", short: "Trial of Wind", title: "Trial of the Cliff Wind",
      desc: "The Red Lotus is climbing the cliff. Wake the three wind seals with Air (key 1) to push back the first wave.",
      enter: [
        { n: "Jinora", t: "The Red Lotus is climbing the cliff. The wind seals can push back the first wave. Wake them, quickly!" },
        { n: "Tenzin", t: "The airbenders are not fighters. We hold the stairs together." }
      ],
      done: [
        { n: "Jinora", t: "The first wave is falling back!" },
        { n: "Tenzin", t: "But their main force is still on the steps." }
      ] },
    { id: "children", type: "rescue", short: "Save the children", title: "Save the dormitory children",
      desc: "Clear the Red Lotus beside each child, then press E to guide them to the safe point.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Young airbender", "Child", "Air acolyte"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Jinora", t: "The youngest are in the dormitory. They are frightened to come out." },
        { n: "Korra", t: "Tell them I am coming. Tell them they are not alone." }
      ],
      done: [
        { n: "Jinora", t: "They are safe. Thank you." },
        { n: "Tenzin", t: "Now the temple steps. Zaheer is almost here." }
      ] },
    { id: "steps", type: "defend", short: "Hold the steps", title: "Hold the temple steps",
      desc: "Stay inside the marked ring and keep the Red Lotus from breaking through the temple steps until the attack ends.",
      config: { center: [0, 10], radius: 8.5, duration: 28, waves: 3, integrity: 100, label: "the steps", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Korra, back to the steps! We cannot hold them without you!",
      enter: [
        { n: "Tenzin", t: "The steps are the only way up. If they break, the children are trapped." },
        { n: "Jinora", t: "We are with you, Korra." }
      ],
      done: [
        { n: "Tenzin", t: "The steps hold!" },
        { n: "Jinora", t: "Korra... Zaheer is here. He is alone." }
      ] },
    { id: "zaheer", type: "boss", short: "Face Zaheer", title: "The confrontation",
      phases: [
        { boss: "Let go your earthly tether. Enter the void. Empty, and become wind.", ally: "He wants you to let go of everything. Do not. Hold on to us." },
        { boss: "I have already killed an Avatar. You are only the next draft of a bad idea.", ally: "We are here, Korra! All of us!" }
      ],
      done: [
        { n: "Jinora", t: "He is down. The airbenders are bringing the antidote." },
        { n: "Korra", t: "It is too late for the poison... but the children are alive." }
      ] }
  ]
};

CHAPTER_ARCS["Korra alone"] = {
  optionalTalk: [
    { n: "Toph", t: "You keep waiting for someone to tell you that you are fixed." },
    { n: "Korra", t: "Is that not what healing is?" },
    { n: "Toph", t: "No. Healing is walking while you are still broken. That is all." }
  ],
  hook: [
    { n: "Toph", t: "You can walk again. Good. Now walk back to your friends before Kuvira takes the whole kingdom." },
    { n: "Korra", t: "Zaofu first. Suyin asked for help, and I am done hiding from a fight." }
  ],
  beats: [
    { id: "stone", type: "trial", short: "Trial of Stone", title: "Trial of the Swamp Stones",
      desc: "The swamp roots have swallowed the old shrine stones. Wake the three earth seals with Earth (key 3) and feel the ground again.",
      enter: [
        { n: "Toph", t: "The swamp roots have swallowed the old shrine stones. Wake the earth seals and the ground will remember where it ends and you begin." },
        { n: "Korra", t: "I am not sure I want to feel this place." }
      ],
      done: [
        { n: "Toph", t: "There. Now you can feel the ground again. Does that not feel better?" },
        { n: "Korra", t: "It feels like standing up after a long time in bed." }
      ] },
    { id: "memories", type: "investigate", short: "Face memories", title: "Face the swamp memories",
      desc: "Clear the swamp shades at each memory, then press E to face it. Three memories show what Korra has carried.",
      config: { spots: [[-11, 10], [10, 7], [0, -3]], clue: "swamp memory", guards: 2, guardTypes: ["grunt", "archer"],
        texts: ["A memory of the poison: not pain, but absence, like the world switching off one color at a time.", "A memory of Asami's voice, patient, reading engineering notes beside a bed for months.", "A memory of a spirit vine glowing in the dark, and a girl deciding, very slowly, that she wanted to see it again."] },
      enter: [
        { n: "Toph", t: "The swamp shows you what is, not what you wish. Go on. Look at it." },
        { n: "Korra", t: "I do not want to." }
      ],
      done: [
        { n: "Toph", t: "You looked. You did not run." },
        { n: "Korra", t: "It still hurts." }
      ] },
    { id: "clearing", type: "defend", short: "Clear the clearing", title: "Clear the swamp clearing",
      desc: "Stay inside the marked ring and hold the clearing until the swamp's shades fall back.",
      config: { center: [0, 10], radius: 8.5, duration: 26, waves: 3, integrity: 100, label: "the clearing", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Stay in the clearing, Korra! Do not let them scatter you!",
      enter: [
        { n: "Toph", t: "The swamp is pushing back. Shadows, vines, whatever is left in you. Hold your ground and let them come." },
        { n: "Korra", t: "I am not running this time." }
      ],
      done: [
        { n: "Toph", t: "You held. Good. Now the real one is coming." },
        { n: "Korra", t: "I know. I can feel it." }
      ] },
    { id: "fear", type: "boss", short: "Echo of fear", title: "The confrontation",
      phases: [
        { boss: "Three years, and you came back to fight yourself in a swamp. How very Avatar of you.", ally: "It is you, in the end. Only you can tell it to sit down. But I will be right here." },
        { boss: "You cannot hit what you refuse to look at.", ally: "Look at it, Korra. Then hit it." }
      ],
      done: [
        { n: "Toph", t: "There. It is quiet now. So are you." },
        { n: "Korra", t: "I think I can walk back. Maybe not all the way yet." }
      ] }
  ]
};

CHAPTER_ARCS["The price of order"] = {
  optionalTalk: [
    { n: "Suyin", t: "You are thinking about her." },
    { n: "Korra", t: "Kuvira. She was your student." },
    { n: "Suyin", t: "She was. And she was right about one thing: the kingdom was broken. She was just wrong about the cure." }
  ],
  hook: [
    { n: "Suyin", t: "Zaofu is holding, but Kuvira is marching on Republic City with her weapon." },
    { n: "Korra", t: "Then I am done waiting. I will face her there, with everyone beside me." }
  ],
  beats: [
    { id: "stone", type: "trial", short: "Trial of Stone", title: "Trial of the Blocked Rail",
      desc: "Kuvira's army blocked the rail line into Zaofu. Wake the three earth seals with Earth (key 3) to raise the ground and stop her supply train.",
      enter: [
        { n: "Suyin", t: "Kuvira's army blocked the rail line into Zaofu. Wake the earth seals and the ground will rise up to stop their advance." },
        { n: "Opal", t: "And her soldiers are already looking for another way in." }
      ],
      done: [
        { n: "Suyin", t: "The rail is blocked! Her supply train is stuck outside the city." },
        { n: "Opal", t: "But she has more soldiers. A lot more." }
      ] },
    { id: "signals", type: "sabotage", short: "Cut rail signals", title: "Cut the rail signals",
      desc: "Clear the Earth Empire soldiers beside each signal, then press E to destroy it. Three signals guide Kuvira's reinforcements.",
      config: { spots: [[-11, 12], [11, 10], [-8, -3]], item: "rail signal", plural: "rail signals", verb: "Destroy", kind: "device", guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2 },
      enter: [
        { n: "Suyin", t: "Those rail signals guide her reinforcements. Destroy them and her army moves blind." },
        { n: "Korra", t: "Then let us blind them." }
      ],
      done: [
        { n: "Suyin", t: "The signals are dark. Her reinforcements will be late." },
        { n: "Korra", t: "Now her soldiers. They are heading for the outer domes." }
      ] },
    { id: "holdouts", type: "rescue", short: "Bring in holdouts", title: "Bring in the holdouts",
      desc: "Clear the danger beside each stubborn neighbour, then press E to bring them inside the inner dome.",
      config: { victims: [[-11, 12], [10, 13], [-8, 1]], safe: [0, 21.5], names: ["Stubborn neighbour", "Old farmer", "Teenager"], guards: 2, guardTypes: ["grunt", "archer"], reinforce: 2, victimHp: 60 },
      enter: [
        { n: "Suyin", t: "Three families are refusing to evacuate. They think surrender will be gentler. It will not. Get them inside." },
        { n: "Korra", t: "I will bring them in. Even if I have to carry them." }
      ],
      done: [
        { n: "Suyin", t: "They are inside. They are not happy, but they are alive." },
        { n: "Korra", t: "Here comes their commander." }
      ] },
    { id: "commander", type: "boss", short: "Empire commander", title: "The confrontation",
      phases: [
        { boss: "The Great Uniter sends her regards. She also sends a hundred tons of metal. I am the polite part.", ally: "He fights like Kuvira taught him. Predictable. Use that." },
        { boss: "Order is a kindness. You have simply never had to provide it.", ally: "Zaofu has never lost a wall. Let us not start today!" }
      ],
      done: [
        { n: "Suyin", t: "He is beaten. The city is holding." },
        { n: "Korra", t: "But Kuvira is still coming. I have to go back to Republic City. I have to be ready." }
      ] }
  ]
};

CHAPTER_ARCS["The last stand"] = {
  optionalTalk: [
    { n: "Asami", t: "You could have let the blast take her." },
    { n: "Korra", t: "I know. I did not want to be that kind of winner." },
    { n: "Asami", t: "That is why I am here with you." },
    { n: "Korra", t: "I was hoping you would say that." }
  ],
  hook: [
    { n: "Mako", t: "The cannon is down, and the spirit wilds are quiet. Republic City is going to need a lot of rebuilding." },
    { n: "Asami", t: "And we have a new portal to understand. Together, I think. If you want to see what is on the other side." }
  ],
  beats: [
    { id: "stone", type: "trial", short: "Trial of Stone", title: "Trial of the Loosened Roots",
      desc: "The spirit-vine cannon is anchored to the ground. Wake the three earth seals with Earth (key 3) and the roots will loosen.",
      enter: [
        { n: "Mako", t: "The spirit-vine cannon is anchored to the ground. Wake the earth seals and the roots will loosen. Then we can cut them." },
        { n: "Asami", t: "The roots feed the charge. Take them away and the weapon is just a very large pipe." }
      ],
      done: [
        { n: "Asami", t: "The roots are loose! Start cutting!" },
        { n: "Mako", t: "The district is still evacuating. We have to buy them time." }
      ] },
    { id: "roots", type: "sabotage", short: "Cut the roots", title: "Cut the spirit-vine roots",
      desc: "Clear the Earth Empire guards beside each root, then press E to sever it. Three main roots feed the cannon.",
      config: { spots: [[-11, 12], [11, 10], [-8, -3]], item: "spirit-vine root", plural: "spirit-vine roots", verb: "Sever", kind: "device", guards: 2, guardTypes: ["grunt", "brute"], reinforce: 2 },
      enter: [
        { n: "Mako", t: "Three main roots feed the cannon. Cut them and the charge collapses." },
        { n: "Asami", t: "I will be with you as soon as the last street is clear." }
      ],
      done: [
        { n: "Asami", t: "The roots are cut! The cannon is losing power!" },
        { n: "Mako", t: "But her soldiers are moving on the shelters." }
      ] },
    { id: "district", type: "defend", short: "Hold the district", title: "Hold the district",
      desc: "Stay inside the marked ring and keep Earth Empire soldiers out of the district until the evacuation finishes.",
      config: { center: [0, 10], radius: 8.5, duration: 28, waves: 3, integrity: 100, label: "the district", guardTypes: ["grunt", "grunt", "archer", "brute"], drain: 4.5, outsideDrain: 1.8 },
      allyWarn: "Korra! Back to the district! There are still people in those streets!",
      enter: [
        { n: "Mako", t: "There are still people in those streets. If the district falls, they have nowhere to go." },
        { n: "Asami", t: "Hold the line. I will keep the weapon off you." }
      ],
      done: [
        { n: "Mako", t: "The district held!" },
        { n: "Asami", t: "And the weapon is down. Korra, she is coming." }
      ] },
    { id: "kuvira", type: "boss", short: "Face Kuvira", title: "The confrontation",
      phases: [
        { boss: "You could have ruled. You could have fixed everything. Instead you came here to stop the only person who was willing to.", ally: "She fights with metal, but she is not made of it. Wear her down!" },
        { boss: "I will not let this city fall apart because you cannot make a decision.", ally: "Korra, the gun is about to blow! Finish this and get clear!" }
      ],
      done: [
        { n: "Mako", t: "It is over. Kuvira is down." },
        { n: "Asami", t: "And the spirit portal... it is opening." }
      ] }
  ]
};

