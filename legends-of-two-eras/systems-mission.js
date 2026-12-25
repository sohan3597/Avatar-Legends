/* Avatar: Legends of Two Eras — story systems, part two.
   Chapter adventure engine: beats from story-arcs.js, conversations, varied
   action scenes, checkpoints, companion assists, saving and the minimap. */

var ELEMENT_TRIAL = {
  0: { name: 'Wind', word: 'Air', verb: 'Channel Air', color: 0xd0f6ef, line: 'Ride the current. Do not force it.' },
  1: { name: 'Tide', word: 'Water', verb: 'Channel Water', color: 0x69d6ff, line: 'Water finds the way around every stone.' },
  2: { name: 'Stone', word: 'Earth', verb: 'Channel Earth', color: 0xb3cb7d, line: 'Stand firm. Make the ground answer.' },
  3: { name: 'Flame', word: 'Fire', verb: 'Channel Fire', color: 0xffa15b, line: 'Breathe first. Then let the fire move.' }
};
var TRIAL_SPOTS = [[9, 7.5], [-10.5, 2.5], [11.5, -4.5]];
var SIDE_PURGE_SPOTS = [[-20, 10], [19, 14], [-16, -14], [-22, -2]];
var trialStones = [], trialGroup = null, trialGate = null, trialGateColliders = [];
var trialMode = 'attune', trialOrder = [0, 1, 2], trialNext = 0;
var resolutionStarted = false, hudTick = 0;

/* Adventure beat state. */
var arcBeatIndex = 0, beatState = {}, beatGroup = null, beatDone = false, beatRestarting = false;
var allyAssistCd = 6, optionalTalkDone = false, allyWarned = false, checkpointTick = 0;
var CHECKPOINT_KEY = 'twoErasCheckpoint';
var sessionSavingCheckpoint = false;

function nextChapterInfo() {
  if (chapterIndex < 2) {
    var n = campaign[avatar][bookIndex].chapters[chapterIndex + 1];
    return { title: n.title, location: n.location, label: 'Next chapter' };
  }
  if (bookIndex < 3) {
    var b = campaign[avatar][bookIndex + 1], n2 = b.chapters[0];
    return { title: n2.title, location: n2.location, label: 'Next book: ' + b.name };
  }
  return null;
}

function arcData() { return (typeof CHAPTER_ARCS !== 'undefined' && CHAPTER_ARCS[chapter().title]) || null; }
function arcBeats() { var a = arcData(); return (a && a.beats) || []; }
function currentBeat() { var b = arcBeats(); return b[arcBeatIndex - 1] || null; }

/* ---------- checkpoints ---------- */
function readCheckpoint() {
  try { return JSON.parse(localStorage.getItem(CHECKPOINT_KEY) || 'null'); } catch (e) { return null; }
}
function clearCheckpoint() { try { localStorage.removeItem(CHECKPOINT_KEY); } catch (e) {} }

function saveCheckpoint(cleared) {
  if (sessionSavingCheckpoint) return;
  if (typeof chapterKey !== 'function' || mode === 'intro' || mode === 'menu') return;
  var beats = arcBeats(); if (!beats.length) return;
  /* Beat 0 is kept only once optional progress exists before the first beat. */
  if (arcBeatIndex < 1 && !cleared && !(sideState > 0 || optionalTalkDone)) return;
  if (!cleared && questStep >= 4) return;
  sessionSavingCheckpoint = true;
  var cp = {
    key: chapterKey(), avatar: avatar, bookIndex: bookIndex, chapterIndex: chapterIndex,
    beat: arcBeatIndex, cleared: !!cleared, score: score, chapterScore: chapterScore,
    conviction: conviction, bond: bond, hp: Math.max(60, Math.round(hp)), charge: Math.round(charge), elapsed: elapsed,
    sideState: sideState, sideFound: sideFound,
    sideTaken: keepsakes.map(function (k) { return !!k.taken; }),
    sidePurge: (sideKind === 'purge' && sideState === 1) ? sideMarks.map(function (m) { return m.hp <= 0; }) : [],
    optionalTalkDone: !!optionalTalkDone
  };
  try { localStorage.setItem(CHECKPOINT_KEY, JSON.stringify(cp)); } catch (e) {}
  if (typeof saveGame === 'function') saveGame();
  sessionSavingCheckpoint = false;
}

function applyCheckpointState(cp) {
  score = cp.score || 0; chapterScore = cp.chapterScore != null ? cp.chapterScore : score;
  conviction = cp.conviction || 0; bond = cp.bond || ''; optionalTalkDone = !!cp.optionalTalkDone;
  elapsed = cp.elapsed || 0; hp = Math.min(100, Math.max(60, cp.hp || 100)); charge = Math.min(100, cp.charge || 0);
  choiceMade = !!bond; midReacted = true;
  if (cp.sideState) restoreSideFromCheckpoint(cp);
}

function restoreSideFromCheckpoint(cp) {
  sideState = cp.sideState; sideFound = cp.sideFound || 0;
  if (sideKind === 'collect') {
    var taken = cp.sideTaken || [];
    keepsakes.forEach(function (k, i) {
      if (taken[i]) { k.taken = true; k.group.visible = false; }
      else k.group.visible = sideState === 1;
    });
  } else if (sideState === 1) {
    var doneFlags = cp.sidePurge || [];
    sideMarks = [];
    SIDE_PURGE_SPOTS.forEach(function (p, i) {
      if (doneFlags[i]) return;
      var e = spawnEnemy(p[0], p[1], false, 'brute');
      e.sideMark = true; e.sideSpot = i; sideMarks.push(e);
    });
    if (!sideMarks.length) sideState = 2;
  }
}

function loadChapter(resume) {
  var c = chapter(), b = campaign[avatar][bookIndex];
  buildWorld(c.biome);
  hp = 100; chi = 100; charge = 0; avatarTime = 0; castCooldown = 0; dodgeCooldown = 0; dodgeTime = 0;
  jumpY = 0; jumpV = 0; questStep = 0; sealCount = 0; allySpoken = false; bossSpawned = false; bossDefeated = false;
  dead = false; elapsed = 0; chapterScore = score; camYaw = 0; camPitch = .5;
  element = avatar === 'aang' ? 0 : 1;
  missionEnded = false; storyBeatShown = false; echoFound = 0; holdTimer = 0;
  waveCount = 0; waveTimer = 2.2; sideState = 0; sideFound = 0; sideNpc = null;
  keepsakes = []; civilians = []; echoes = []; sideMarks = [];
  bond = ''; choiceMade = false; midReacted = false; bossPhaseIdx = 0; resolutionStarted = false; hudTick = 0;
  trialStones = []; trialGroup = null; trialGate = null; trialGateColliders = []; trialMode = 'attune'; trialOrder = [0, 1, 2]; trialNext = 0;
  arcBeatIndex = 0; beatState = {}; beatGroup = null; beatDone = false; beatRestarting = false;
  allyAssistCd = 5; optionalTalkDone = false; allyWarned = false; dialogAwaitingChoice = false;
  questKind = lore().k || 'relics';
  seals.forEach(function (s) { s.group.visible = false; });

  $('introBook').textContent = (b.original ? 'Original epilogue · non-canonical' : 'Book ' + ['I', 'II', 'III', 'IV'][bookIndex] + ': ' + b.name) + ' · Chapter ' + (chapterIndex + 1) + ' / 3';
  $('introTitle').textContent = c.title;
  $('introText').textContent = c.intro;
  $('introLocation').textContent = '◇ ' + c.location.toUpperCase() + ' · ' + (lore().goal || 'A new chapter');
  var threadEl = $('introThread');
  if (threadEl) threadEl.textContent = spiritThread();
  $('playerName').textContent = avatar.toUpperCase();
  $('portrait').textContent = avatar === 'aang' ? 'A' : 'K';
  $('locationLabel').textContent = c.location;
  $('questBook').textContent = b.name.toUpperCase() + ' / ' + c.title.toUpperCase();
  $('bossHud').style.display = 'none';
  if (typeof BOOK_ARCS !== 'undefined' && BOOK_ARCS[b.name] && $('introPrologue')) $('introPrologue').textContent = BOOK_ARCS[b.name].prologue;
  if (typeof rebuildAlly === 'function') rebuildAlly();
  syncAllyBeacon();
  setupSide();
  updateElements();

  /* Continue from a saved story checkpoint when the chapter matches. */
  var cp = resume ? readCheckpoint() : null;
  if (cp && cp.key === chapterKey() && cp.beat >= 0) {
    applyCheckpointState(cp);
    showScreen('playing');
    if (typeof resetTutorialForChapter === 'function') resetTutorialForChapter();
    player.rotation.y = Math.atan2(-Math.sin(camYaw), -Math.cos(camYaw));
    allyMarker.visible = false;
    initAudio();
    if (cp.beat === 0) {
      /* Optional progress made before the first beat is restored in the opening scene. */
      syncAllyBeacon(); questStep = 0;
      updateQuest(); updateHUD();
      notify('Checkpoint · the opening scene');
    } else if (cp.cleared) {
      questStep = 4; arcBeatIndex = arcBeats().length; bossDefeated = true;
      player.position.set(0, 0, -24); ally.position.set(2.4, 0, -23.2);
      makePortal(); updateQuest(); updateHUD();
      notify('Checkpoint · the spirit gate is open');
    } else {
      ally.position.set(1.9, 0, 20.6);
      startBeat(cp.beat, { resumed: true, skipEnter: true });
    }
    saveGame();
    return;
  }

  updateQuest();
  if (typeof resetTutorialForChapter === 'function') resetTutorialForChapter();
  saveGame();
  showScreen('intro');
}

/* Keep the tall beacon locked to the real companion object, whatever model was built. */
function syncAllyBeacon() {
  if (!ally || !allyMarker) return;
  allyMarker.position.set(ally.position.x, 0, ally.position.z);
  allyMarker.visible = questStep === 0;
}

function beginChapter() {
  initAudio();
  player.rotation.y = Math.atan2(-Math.sin(camYaw), -Math.cos(camYaw));
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  showScreen('playing');
  notify('Speak with ' + chapter().ally + ' at the golden beacon');
  updateHUD();
  if (typeof syncTutorial === 'function') syncTutorial();
}

function startObjective() {
  if (questStep !== 0) return;
  allySpoken = true; allyMarker.visible = false; questStep = 2;
  var beats = arcBeats();
  if (!beats.length) { finishChapter(); return; }
  var first = beats[0], lines = [];
  /* The choice made in the opening talk is answered right away by the companion. */
  if (bond) lines.push({ n: chapter().ally, t: bondReaction('trial') });
  if (first.enter) lines = lines.concat(first.enter);
  arcBeatIndex = 1; updateQuest();
  if (lines.length) showBeat(lines, 0, function () { startBeat(1, { skipEnter: true }); });
  else startBeat(1, {});
}

/* ---------- beat lifecycle ---------- */
function setupBeat(beat) {
  beatState = { type: beat.type, cfg: beat.config || {} };
  beatGroup = new THREE.Group(); worldGroup.add(beatGroup);
  allyAssistCd = Math.max(allyAssistCd, 5);
  if (beat.type === 'trial') beginTrial();
  else if (beat.type === 'sabotage') setupSabotage(beat);
  else if (beat.type === 'investigate') setupInvestigate(beat);
  else if (beat.type === 'rescue') setupRescue(beat);
  else if (beat.type === 'escort') setupEscort(beat);
  else if (beat.type === 'defend') setupDefend(beat);
  else if (beat.type === 'chase') setupChase(beat);
  else if (beat.type === 'duel') setupDuel(beat);
}

function startBeat(i, opts) {
  opts = opts || {};
  cleanupBeat();
  var beats = arcBeats(), beat = beats[i - 1];
  if (!beat) return;
  arcBeatIndex = i; beatDone = false; beatRestarting = false; allyWarned = false;
  questStep = beat.type === 'trial' ? 1 : beat.type === 'boss' ? 3 : 2;
  allyMarker.visible = false;
  if (beat.type === 'boss' && opts.resumed) { beginConfrontationBeat(beat, true); return; }
  var run = function () {
    if (beat.type === 'boss') { beginConfrontationBeat(beat, false); return; }
    setupBeat(beat);
    updateQuest();
    saveCheckpoint();
    if (opts.resumed) notify('Checkpoint · ' + (beat.short || beat.title));
    else if (beat.type !== 'trial') notify('Objective · ' + (beat.short || beat.title));
    if (typeof syncTutorial === 'function') syncTutorial();
  };
  if (opts.skipEnter || !beat.enter || !beat.enter.length) run();
  else { updateQuest(); showBeat(beat.enter, 0, run); }
}

function cleanupBeat() {
  /* Side-favor stragglers are separate from the chapter beat and stay in the world. */
  enemies = enemies.filter(function (e) {
    if (e.sideMark && e.hp > 0 && e.group && e.group.parent) return true;
    if (e.hp > 0) e.hp = 0;
    if (e.group && e.group.parent) worldGroup.remove(e.group);
    return false;
  });
  if (typeof shots !== 'undefined' && shots.length) {
    shots.forEach(function (s) { if (s.group && s.group.parent) worldGroup.remove(s.group); });
    shots.length = 0;
  }
  if (typeof clearWarnings === 'function') clearWarnings();
  if (beatGroup) { if (beatGroup.parent) worldGroup.remove(beatGroup); beatGroup = null; }
  if (trialGroup) { if (trialGroup.parent) worldGroup.remove(trialGroup); trialGroup = null; trialStones = []; }
  if (trialGateColliders.length) colliders = colliders.filter(function (c) { return trialGateColliders.indexOf(c) < 0; });
  trialGateColliders = []; trialGate = null;
  if ($('bossHud')) $('bossHud').style.display = 'none';
  beatState = {}; civilians = []; echoes = [];
}

function completeBeat() {
  if (beatDone) return;
  beatDone = true;
  var beat = currentBeat(), nextIndex = arcBeatIndex + 1;
  var lost = 0;
  if (beatState.type === 'rescue') lost = (beatState.victims || []).filter(function (v) { return v.lost; }).length;
  if (beatState.type === 'escort') lost = (beatState.allies || []).filter(function (a) { return a.lost; }).length;
  var lines = (beat && beat.done) ? beat.done.slice() : [];
  if (lost > 0) lines.unshift({ n: chapter().ally, t: 'We lost ' + lost + ' today. That will stay with us. But the ones you saved are alive because you kept moving.' });
  cleanupBeat();
  score += 120; charge = Math.min(100, charge + 15);
  recordJournal('Beat complete: ' + (beat.short || beat.title) + '.', 'trial');
  if (mode === 'playing') notify('Objective complete · ' + (beat.short || beat.title));
  var proceed = function () {
    if (nextIndex <= arcBeats().length) startBeat(nextIndex, {});
    else { questStep = 4; updateQuest(); }
  };
  if (lines.length) showBeat(lines, 0, proceed); else proceed();
}

function restartBeat(reason) {
  if (beatRestarting || beatDone) return;
  beatRestarting = true;
  var i = arcBeatIndex;
  cleanupBeat();
  hp = Math.min(100, Math.max(hp, 62)); charge = Math.min(100, charge + 15); chi = 100;
  dialogAwaitingChoice = false;
  talk(chapter().ally, (reason || 'We lost that round.') + ' Catch your breath. We try again.', function () {
    beatRestarting = false;
    startBeat(i, { skipEnter: true });
  }, null);
}

function makeHpUI(parent, width, color) {
  var ui = new THREE.Group(); parent.add(ui); ui.position.y = 2.55;
  var back = new THREE.Mesh(new THREE.PlaneGeometry(width || .7, .06), new THREE.MeshBasicMaterial({ color: 0x253f48 }));
  ui.add(back);
  var bar = new THREE.Mesh(new THREE.PlaneGeometry((width || .7) - .04, .04), new THREE.MeshBasicMaterial({ color: color || 0x9fe0a8 }));
  bar.position.z = .01; ui.add(bar);
  return { ui: ui, bar: bar };
}

function spawnBeatGuards(x, z, count, types) {
  var offs = [[-2.6, -1.4], [2.6, 1.4], [-2.2, 2.4], [2.4, -2.4], [0, -3.0], [0, 3.0]];
  var made = [];
  for (var i = 0; i < count; i++) {
    var o = offs[i % offs.length];
    var gx = THREE.MathUtils.clamp(x + o[0], -22, 22), gz = THREE.MathUtils.clamp(z + o[1], -9, 22);
    if (!validPosition(gx, gz)) { gx = x; gz = z + 2.2; }
    if (!validPosition(gx, gz)) { gx = x + 2.5; gz = z; }
    var e = spawnEnemy(gx, gz, false, types[i % types.length]);
    e.beatGuard = true; e.homeX = gx; e.homeZ = gz; e.guardX = x; e.guardZ = z; e.guardR = 5.5;
    made.push(e);
  }
  return made;
}

/* ---------- companion abilities ---------- */
var ALLY_ABILITIES = {
  'Katara': { name: 'Tide Lash', dmg: 14, stun: 1.8, range: 7.5, max: 4, el: 1, color: 0x69d6ff, heal: 5, tone: 390 },
  'Sokka': { name: 'Boomerang', dmg: 20, stun: 0.8, range: 13, max: 2, el: 0, color: 0xd9e7e4, tone: 520 },
  'Toph': { name: 'Ground Shake', dmg: 24, stun: 1.6, range: 7, max: 4, el: 2, color: 0xb3cb7d, tone: 120 },
  'Zuko': { name: 'Fire Arc', dmg: 26, stun: 0.4, range: 12, max: 2, el: 3, color: 0xffa15b, tone: 210 },
  'Yue': { name: "Moon's Grace", dmg: 12, stun: 1.4, range: 7.5, max: 4, el: 1, color: 0xcfe9ff, heal: 8, tone: 440 },
  'King Bumi': { name: 'Rock Rise', dmg: 28, stun: 1.2, range: 7, max: 4, el: 2, color: 0xb3cb7d, tone: 110 },
  'Tenzin': { name: 'Air Spiral', dmg: 16, stun: 1.9, range: 7.5, max: 4, el: 0, color: 0xd0f6ef, tone: 650 },
  'Mako': { name: 'Lightning', dmg: 30, stun: 1.0, range: 14, max: 1, el: 3, color: 0xffd27a, tone: 760 },
  'Bolin': { name: 'Rock Barrage', dmg: 18, stun: 0.8, range: 11, max: 3, el: 2, color: 0xb3cb7d, tone: 180 },
  'Jinora': { name: 'Spirit Light', dmg: 10, stun: 2.2, range: 8.5, max: 5, el: 0, color: 0xd7c8ff, charge: 8, tone: 680 },
  'Suyin': { name: 'Metal Whip', dmg: 22, stun: 1.0, range: 11, max: 3, el: 2, color: 0xcfd8d2, tone: 300 },
  'Asami': { name: 'Shock Glove', dmg: 22, stun: 2.0, range: 9, max: 2, el: 3, color: 0xffe38a, tone: 540 },
  'Kai': { name: 'Air Scooter', dmg: 14, stun: 1.5, range: 8, max: 3, el: 0, color: 0xd0f6ef, tone: 600 }
};
var ALLY_DEFAULT_ABILITY = { name: 'Assist', dmg: 16, stun: 1.0, range: 8, max: 2, el: 0, color: 0xd0f6ef, tone: 560 };

function tryAllyAssist() {
  if (!ally || allyAssistCd > 0 || beatDone || dead) return;
  var c = chapter(), ab = ALLY_ABILITIES[c.ally] || ALLY_DEFAULT_ABILITY;
  var targets = enemies.filter(function (e) {
    return e.hp > 0 && !e.runner && !e.sideMark && e.group.position.distanceTo(player.position) <= ab.range + (e.boss ? 2.5 : 0);
  });
  if (!targets.length) return;
  targets.sort(function (a, b) { return a.group.position.distanceTo(player.position) - b.group.position.distanceTo(player.position); });
  targets = targets.slice(0, ab.max);
  targets.forEach(function (e) {
    if (ab.dmg) hurtEnemy(e, ab.dmg * (e.boss ? .75 : 1), ab.el, e.group.position);
    if (ab.stun) e.stun = Math.max(e.stun, ab.stun * (e.boss ? .55 : 1));
  });
  if (ab.heal) hp = Math.min(100, hp + ab.heal);
  if (ab.charge) charge = Math.min(100, charge + ab.charge);
  burst(player.position.clone().add(new THREE.Vector3(0, 1.3, 0)), ab.color, 18, 1.1);
  tone(ab.tone, .25, 'sine', .05);
  notify(c.ally.toUpperCase() + ' · ' + ab.name);
  allyAssistCd = (questStep === 3 || beatState.type === 'duel') ? 14 : 10;
}

function updateAllyFollow(dt) {
  if (!ally || !player) return;
  /* The companion walks beside the Avatar and joins every action beat. */
  var y = player.rotation.y;
  var ox = 2.2 * Math.cos(y) - 1.5 * Math.sin(y);
  var oz = -2.2 * Math.sin(y) - 1.5 * Math.cos(y);
  var tx = player.position.x + ox, tz = player.position.z + oz;
  var dist = Math.hypot(ally.position.x - player.position.x, ally.position.z - player.position.z);
  if (dist > 22) {
    if (validPosition(tx, tz)) ally.position.set(tx, 0, tz);
    return;
  }
  var dx = tx - ally.position.x, dz = tz - ally.position.z, d = Math.hypot(dx, dz);
  if (d > 0.85) {
    var sp = Math.min(8.2, 2.4 + d * 2.4) * dt;
    var nx = ally.position.x + dx / d * sp, nz = ally.position.z + dz / d * sp;
    if (validPosition(nx, ally.position.z)) ally.position.x = nx;
    if (validPosition(ally.position.x, nz)) ally.position.z = nz;
    ally.rotation.y = Math.atan2(dx, dz);
  } else {
    ally.rotation.y = player.rotation.y;
  }
}

/* ---------- elemental trial (a beat type) ---------- */
function trialName() { return (typeof ELEMENT_TRIAL !== 'undefined' && ELEMENT_TRIAL[featuredElement()]) || { name: 'Element', word: 'Air', line: '' }; }

function buildTrial() {
  trialStones = []; trialGroup = new THREE.Group(); worldGroup.add(trialGroup);
  var el = featuredElement(), tn = ELEMENT_TRIAL[el];
  trialMode = ['hunt', 'investigate', 'duel'].indexOf(questKind) >= 0 ? 'flow' : 'attune';
  var seed = (bookIndex * 3 + chapterIndex) % 3;
  trialOrder = trialMode === 'flow' ? [[0, 1, 2], [1, 2, 0], [2, 0, 1]][seed] : [0, 1, 2];
  trialNext = 0;
  var names = ['east', 'west', 'river'];

  TRIAL_SPOTS.forEach(function (p, i) {
    var g = new THREE.Group(); g.position.set(p[0], 0, p[1]); trialGroup.add(g);
    var stoneMat = new THREE.MeshStandardMaterial({ color: tn.color, emissive: tn.color, emissiveIntensity: .45, roughness: .35 });
    var base = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.35, .36, 10), mat(0x566b6f, .95));
    base.position.y = .18; base.castShadow = true; base.receiveShadow = true; g.add(base);
    var plinth = new THREE.Mesh(new THREE.CylinderGeometry(.58, .82, .3, 8), mat(0xa7b6ac, .9));
    plinth.position.y = .5; plinth.castShadow = true; g.add(plinth);
    var crystal = new THREE.Mesh(new THREE.OctahedronGeometry(.48), stoneMat);
    crystal.position.y = 1.85; crystal.castShadow = true; g.add(crystal);
    var ringMesh = ring(1.65, tn.color, g); ringMesh.position.y = .06;
    var beacon = glowPillar(0, 0, tn.color, g);
    trialStones.push({ index: i, x: p[0], z: p[1], label: names[i], group: g, crystal: crystal, material: stoneMat, ring: ringMesh, beacon: beacon, active: false });
  });

  /* The barrier keeps the deep road shut until all three seals wake. */
  trialGateColliders = [];
  trialGate = new THREE.Group(); trialGate.position.set(0, 0, -11); trialGroup.add(trialGate);
  var wallMat = new THREE.MeshBasicMaterial({ color: tn.color, transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false });
  var wall = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.6), wallMat);
  wall.position.y = 1.9; trialGate.add(wall);
  [-4.7, 4.7].forEach(function (x) {
    var post = new THREE.Mesh(new THREE.CylinderGeometry(.34, .46, 4.2, 8), mat(0x62777a, .95));
    post.position.set(x, 2.1, 0); post.castShadow = true; trialGate.add(post);
    var cap = new THREE.Mesh(new THREE.OctahedronGeometry(.3), new THREE.MeshBasicMaterial({ color: tn.color }));
    cap.position.set(x, 4.45, 0); trialGate.add(cap);
  });
  var sealRing = ring(3.2, tn.color, trialGate); sealRing.position.y = .08;
  trialGate.userData.wall = wall;
  [[-3.1, 1.25], [0, 1.25], [3.1, 1.25]].forEach(function (c) {
    var col = { x: c[0], z: -11, r: c[1] };
    colliders.push(col); trialGateColliders.push(col);
  });
}

function beginTrial() {
  questStep = 1;
  allyMarker.visible = false;
  buildTrial();
  updateQuest();
  var tn = trialName();
  recordJournal('Elemental trial begun at ' + chapter().location + ': wake the three ' + tn.name + ' seals with ' + tn.word + 'bending.', 'trial');
  notify('Trial of ' + tn.name + ' · Select ' + tn.word + ' (key ' + (featuredElement() + 1) + ') and wake three seals');
  if (typeof tutorialEvent === 'function') tutorialEvent('trial');
}

function trialNearby() {
  var tn = trialName();
  for (var i = 0; i < trialStones.length; i++) {
    var s = trialStones[i];
    if (s.active) continue;
    if (distance2(player, s.x, s.z) >= 3.7) continue;
    if (trialMode === 'flow' && i !== trialOrder[trialNext]) return { type: 'trialLocked', stone: s, label: 'Follow the glowing gold seal first' };
    if (element !== featuredElement()) return { type: 'trialWrong', stone: s, label: 'Needs ' + tn.word + ' · press ' + (featuredElement() + 1) + ', then ' + keyLabel('interact') };
    return { type: 'trial', stone: s, label: 'Channel ' + tn.word + ' into the ' + s.label + ' seal' };
  }
  return null;
}

function handleTrialInteract(n) {
  var tn = trialName();
  if (n.type === 'trialWrong') {
    notify('This seal answers to ' + tn.word + '. Press ' + (featuredElement() + 1) + ' to select ' + tn.word + ', then ' + keyLabel('interact') + '.');
    tone(160, .2, 'square', .035);
    return;
  }
  if (n.type === 'trialLocked') {
    notify('The current runs another way. Follow the gold seal on your map first.');
    tone(160, .2, 'square', .035);
    return;
  }
  if (n.type === 'trial') { if (typeof tutorialEvent === 'function') tutorialEvent('interact'); activateTrialStone(n.stone); }
}

function activateTrialStone(s) {
  if (!s || s.active) return;
  s.active = true;
  var el = featuredElement(), tn = ELEMENT_TRIAL[el];
  s.material.color.setHex(0xa9e7b6); s.material.emissive.setHex(0x78c78e); s.material.emissiveIntensity = .75;
  s.beacon.visible = false;
  s.ring.material.color.setHex(0xc9f0cf);
  burst(new THREE.Vector3(s.x, 1.7, s.z), tn.color, 30);
  score += 40; charge = Math.min(100, charge + 6);
  tone(540, .3, 'sine', .07);
  var done = trialStones.filter(function (x) { return x.active; }).length;
  if (trialMode === 'flow') trialNext = Math.min(3, trialNext + 1);
  notify('Seal awakened · ' + done + ' / 3 · ' + tn.line);
  updateQuest();
  if (done >= 3) completeTrial();
}

function completeTrial() {
  if (trialGate) {
    burst(new THREE.Vector3(0, 1.8, -11), ELEMENT_TRIAL[featuredElement()].color, 44, 1.5);
    if (trialGate.parent) trialGate.parent.remove(trialGate);
    trialGate = null;
  }
  if (trialGateColliders.length) colliders = colliders.filter(function (c) { return trialGateColliders.indexOf(c) < 0; });
  trialGateColliders = [];
  shake = Math.max(shake, .18);
  score += 80;
  var tn = trialName();
  recordJournal('Trial of ' + tn.name + ' complete at ' + chapter().location + '. The barrier dissolved and the road opened.', 'trial');
  notify('Trial of ' + tn.name + ' complete · the barrier dissolves');
  completeBeat();
}

/* ---------- sabotage and investigation beats ---------- */
function buildBeatItem(beat, x, z, i) {
  var cfg = beat.config || {}, g = new THREE.Group(); g.position.set(x, 0, z); beatGroup.add(g);
  if (beat.type === 'investigate') {
    glowPillar(0, 0, 0xc9b6ff, g);
    var torus = new THREE.Mesh(new THREE.TorusGeometry(.72, .05, 6, 32), new THREE.MeshBasicMaterial({ color: 0xd7c8ff, transparent: true, opacity: .85 }));
    torus.position.y = 1.6; torus.rotation.x = Math.PI / 2; g.add(torus);
    g.userData.spin = torus;
  } else if (cfg.kind === 'banner') {
    mesh(new THREE.CylinderGeometry(.09, .12, 3.1, 6), new THREE.MeshStandardMaterial({ color: 0x4a3b2c, roughness: .9 }), 0, 1.55, 0, g);
    var cloth = mesh(new THREE.PlaneGeometry(1.4, 1.0), new THREE.MeshStandardMaterial({ color: 0x9a2d2d, side: THREE.DoubleSide, roughness: .8 }), .72, 2.45, 0, g);
    cloth.rotation.y = .15; g.userData.cloth = cloth;
    ring(1.35, 0xffc08f, g);
    glowPillar(0, 0, 0xffb08a, g);
  } else {
    mesh(new THREE.BoxGeometry(.9, 1.15, .9), new THREE.MeshStandardMaterial({ color: 0x3d4750, roughness: .7 }), 0, .6, 0, g);
    mesh(new THREE.OctahedronGeometry(.34), new THREE.MeshBasicMaterial({ color: 0xffb27a }), 0, 1.65, 0, g);
    ring(1.35, 0xffc08f, g);
    glowPillar(0, 0, 0xffb08a, g);
  }
  return { index: i, x: x, z: z, group: g, taken: false, label: (cfg.item || cfg.clue || 'target') + ' ' + (i + 1), text: (cfg.texts && cfg.texts[i]) || '' };
}

function setupSabotage(beat) {
  var cfg = beat.config || {}; beatState.items = []; beatState.doneCount = 0; beatState.reinforced = false;
  (cfg.spots || []).forEach(function (p, i) { beatState.items.push(buildBeatItem(beat, p[0], p[1], i)); });
  (cfg.spots || []).forEach(function (p) { spawnBeatGuards(p[0], p[1], cfg.guards != null ? cfg.guards : 2, cfg.guardTypes || ['grunt', 'archer']); });
}

function setupInvestigate(beat) {
  var cfg = beat.config || {}; beatState.items = []; beatState.doneCount = 0;
  (cfg.spots || []).forEach(function (p, i) { beatState.items.push(buildBeatItem(beat, p[0], p[1], i)); });
  (cfg.spots || []).forEach(function (p) { spawnBeatGuards(p[0], p[1], cfg.guards != null ? cfg.guards : 2, cfg.guardTypes || ['grunt', 'archer']); });
}

function interactItem(item) {
  var beat = currentBeat(); if (!beat || !item || item.taken || !beatState.items) return;
  var cfg = beatState.cfg || {};
  if (typeof tutorialEvent === 'function') tutorialEvent('interact');
  item.taken = true; item.group.visible = false; beatState.doneCount++;
  score += 140; charge = Math.min(100, charge + 14); hp = Math.min(100, hp + 4);
  burst(new THREE.Vector3(item.x, 1.4, item.z), beat.type === 'investigate' ? 0xd7c8ff : 0xffb27a, 20);
  tone(600, .3, 'sine', .06);
  if (beat.type === 'investigate') {
    var text = item.text || 'The clue fades before it can take shape.';
    recordJournal('Clue ' + beatState.doneCount + ' of ' + beatState.items.length + ' read: ' + text, 'echo');
    updateQuest();
    var title = cfg.clue ? cfg.clue.charAt(0).toUpperCase() + cfg.clue.slice(1) : 'Clue';
    talk(title, text, function () {
      if (beatState.items && beatState.items.every(function (i) { return i.taken; }) && !beatDone) completeBeat();
    }, null);
    return;
  }
  recordJournal('Disrupted ' + item.label + ' at ' + chapter().location + ' (' + beatState.doneCount + ' of ' + beatState.items.length + ').', 'trial');
  if (cfg.reinforce && !beatState.reinforced) {
    beatState.reinforced = true;
    [[-9, 2, 'grunt'], [9, 1, 'archer'], [0, 6, 'grunt']].slice(0, Math.max(1, cfg.reinforce)).forEach(function (o) {
      var gx = THREE.MathUtils.clamp(player.position.x + o[0], -20, 20), gz = THREE.MathUtils.clamp(player.position.z + o[1], -8, 22);
      if (!validPosition(gx, gz)) { gx = player.position.x; gz = THREE.MathUtils.clamp(player.position.z - 6, -8, 22); }
      spawnEnemy(gx, gz, false, o[2]);
    });
    notify('Reinforcements are closing in. Clear them and finish the job.');
  } else notify(item.label + ' disabled · ' + beatState.doneCount + ' / ' + beatState.items.length);
  updateQuest();
  if (beatState.items.every(function (i) { return i.taken; })) completeBeat();
}

/* ---------- rescue beat ---------- */
function setupRescue(beat) {
  var cfg = beat.config || {};
  beatState.safe = cfg.safe || [0, 21.5]; beatState.victims = []; beatState.reinforced = false;
  var sz = new THREE.Group(); sz.position.set(beatState.safe[0], 0, beatState.safe[1]); beatGroup.add(sz);
  ring(2.2, 0x9fe0a8, sz); glowPillar(0, 0, 0x9fe0a8, sz);
  (cfg.victims || []).forEach(function (p, i) {
    var rig = createPerson('villager'), g = rig.group; g.position.set(p[0], 0, p[1]); g.rotation.y = Math.PI * .8; beatGroup.add(g);
    var ui = makeHpUI(g, .7, 0x9fe0a8);
    beatState.victims.push({ index: i, name: (cfg.names && cfg.names[i]) || ('Villager ' + (i + 1)), x: p[0], z: p[1], group: g, rig: rig, hp: cfg.victimHp || 70, max: cfg.victimHp || 70, bar: ui.bar, ui: ui.ui, rescued: false, arrived: false, lost: false, phase: Math.random() * 6 });
    spawnBeatGuards(p[0], p[1], cfg.guards != null ? cfg.guards : 2, cfg.guardTypes || ['grunt', 'grunt']).forEach(function (e) { e.guardX = p[0]; e.guardZ = p[1]; e.guardR = 4.6; });
  });
}

function rescueVictim(v) {
  if (!v || v.rescued || v.lost) return;
  if (typeof tutorialEvent === 'function') tutorialEvent('interact');
  v.rescued = true; score += 90; charge = Math.min(100, charge + 10);
  burst(v.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0x9fe0a8, 16); tone(640, .3, 'sine', .06);
  recordJournal('Guided ' + v.name + ' to safety at ' + chapter().location + '.', 'trial');
  var cfg = beatState.cfg || {};
  if (cfg.reinforce && !beatState.reinforced) {
    beatState.reinforced = true;
    var s = beatState.safe || [0, 21.5];
    [[-8, 1, 'grunt'], [8, -1, 'archer']].slice(0, Math.min(1, cfg.reinforce || 0)).forEach(function (o) {
      var gx = THREE.MathUtils.clamp(s[0] + o[0], -20, 20), gz = THREE.MathUtils.clamp(s[1] + o[1] - 4, -8, 22);
      if (!validPosition(gx, gz)) { gx = s[0] + o[0] * .6; gz = 15; }
      spawnEnemy(gx, gz, false, o[2]);
    });
    notify('Raiders are trying to cut off the route! Keep them off the villagers.');
  } else notify(v.name + ' is heading to safety.');
  updateQuest();
}

function updateRescue(dt) {
  var bs = beatState, vs = bs.victims || [], safe = bs.safe || [0, 21.5];
  if (!vs.length) return;
  vs.forEach(function (v) {
    if (v.lost) return;
    if (v.rescued) {
      if (v.arrived) return;
      var dx = safe[0] - v.group.position.x, dz = safe[1] - v.group.position.z, d = Math.hypot(dx, dz);
      if (d < 1.8) { v.arrived = true; v.group.visible = false; notify(v.name + ' reached safety.'); updateQuest(); return; }
      var nx = v.group.position.x + dx / d * 4.8 * dt, nz = v.group.position.z + dz / d * 4.8 * dt;
      if (validPosition(nx, v.group.position.z)) v.group.position.x = nx;
      if (validPosition(v.group.position.x, nz)) v.group.position.z = nz;
      v.group.rotation.y = Math.atan2(dx, dz);
      v.rig.legs[0].rotation.x = Math.sin(worldTime * 9 + v.phase) * .5; v.rig.legs[1].rotation.x = -Math.sin(worldTime * 9 + v.phase) * .5;
      return;
    }
    v.ui.quaternion.copy(camera.quaternion);
    var threat = enemies.filter(function (e) { return e.hp > 0 && !e.sideMark && e.group.position.distanceTo(v.group.position) < 5.6; });
    if (threat.length) {
      v.hp -= dt * 1.6 * threat.length; v.bar.scale.x = Math.max(0, v.hp / v.max);
      if (v.hp <= 0) {
        v.lost = true; v.group.visible = false;
        burst(v.group.position.clone().add(new THREE.Vector3(0, 1, 0)), 0xff9180, 18);
        notify(v.name + ' was lost.'); recordJournal('Lost ' + v.name + ' at ' + chapter().location + '.', 'trial'); updateQuest();
      }
    }
  });
  if (vs.every(function (v) { return v.lost || v.arrived; })) {
    var saved = vs.filter(function (v) { return v.rescued; }).length;
    if (!saved) { restartBeat('We did not save anyone.'); return; }
    completeBeat();
  }
}

/* ---------- escort beat ---------- */
function setupEscort(beat) {
  var cfg = beat.config || {}; beatState.exit = cfg.exit || [0, -5]; beatState.allies = [];
  beatState.ambushes = (cfg.ambushes || []).map(function (a) { return { frac: a.frac, spots: a.spots || [], done: false }; });
  var ex = new THREE.Group(); ex.position.set(beatState.exit[0], 0, beatState.exit[1]); beatGroup.add(ex);
  ring(2.1, 0x9fe0a8, ex); glowPillar(0, 0, 0x9fe0a8, ex);
  (cfg.start || [[-2.5, 15], [0, 13.5], [2.5, 15]]).forEach(function (p, i) {
    var rig = createPerson('villager'), g = rig.group; g.position.set(p[0], 0, p[1]); g.rotation.y = Math.PI; beatGroup.add(g);
    var ui = makeHpUI(g, .7, 0x9fe0a8);
    beatState.allies.push({ index: i, name: (cfg.names && cfg.names[i]) || ('Ally ' + (i + 1)), group: g, rig: rig, hp: cfg.allyHp || 70, max: cfg.allyHp || 70, bar: ui.bar, ui: ui.ui, arrived: false, lost: false, phase: Math.random() * 6, startX: p[0], startZ: p[1] });
  });
}

function updateEscort(dt) {
  var bs = beatState, all = bs.allies || [];
  if (!all.length) return;
  var ex = bs.exit || [0, -5];
  var live = all.filter(function (a) { return !a.arrived && !a.lost; });
  if (!live.length) {
    var arrived = all.filter(function (a) { return a.arrived; }).length;
    if (!arrived) { restartBeat('The whole column was lost.'); return; }
    completeBeat(); return;
  }
  var anyEnemy = enemies.some(function (e) { return e.hp > 0 && !e.sideMark; });
  var lead = 0;
  live.forEach(function (a) {
    var total = Math.hypot(a.startX - ex[0], a.startZ - ex[1]) || 1;
    var remain = Math.hypot(a.group.position.x - ex[0], a.group.position.z - ex[1]);
    lead = Math.max(lead, 1 - remain / total);
  });
  var triggered = false;
  (bs.ambushes || []).forEach(function (am) {
    if (!am.done && lead >= am.frac - .01 && !anyEnemy) {
      am.done = true; triggered = true;
      (am.spots || []).forEach(function (p, i) { spawnEnemy(p[0], p[1], false, i === 2 ? 'brute' : (i === 1 ? 'archer' : 'grunt')); });
      notify('Ambush on the route! Clear the road so the column can move.');
      tone(130, .3, 'sawtooth', .04);
    }
  });
  var blocked = triggered || enemies.some(function (e) { return e.hp > 0 && !e.sideMark; });
  live.forEach(function (a) {
    a.ui.quaternion.copy(camera.quaternion);
    var threat = enemies.filter(function (e) { return e.hp > 0 && !e.sideMark && a.group.position.distanceTo(e.group.position) < 3.8; });
    if (threat.length) {
      a.hp -= dt * 2.6 * threat.length; a.bar.scale.x = Math.max(0, a.hp / a.max);
      if (a.hp <= 0) {
        a.lost = true; a.group.visible = false;
        burst(a.group.position.clone().add(new THREE.Vector3(0, 1, 0)), 0xff9180, 18);
        notify(a.name + ' was lost on the route.'); recordJournal('Lost ' + a.name + ' on the route at ' + chapter().location + '.', 'trial'); updateQuest(); return;
      }
    }
    if (blocked) return;
    var dx = ex[0] - a.group.position.x, dz = ex[1] - a.group.position.z, d = Math.hypot(dx, dz);
    if (d < 2.0) { a.arrived = true; a.group.visible = false; notify(a.name + ' reached the gate.'); updateQuest(); return; }
    var nx = a.group.position.x + dx / d * 2.7 * dt, nz = a.group.position.z + dz / d * 2.7 * dt;
    if (validPosition(nx, a.group.position.z)) a.group.position.x = nx;
    if (validPosition(a.group.position.x, nz)) a.group.position.z = nz;
    a.group.rotation.y = Math.atan2(dx, dz);
    a.rig.legs[0].rotation.x = Math.sin(worldTime * 8 + a.phase) * .5; a.rig.legs[1].rotation.x = -Math.sin(worldTime * 8 + a.phase) * .5;
  });
}

/* ---------- defend beat ---------- */
function setupDefend(beat) {
  var cfg = beat.config || {}, center = cfg.center || [0, 10], radius = cfg.radius || 8.5;
  beatState.center = center; beatState.radius = radius; beatState.remaining = cfg.duration || 26;
  beatState.integrity = cfg.integrity || 100; beatState.waves = cfg.waves || 3; beatState.wave = 0;
  beatState.nextWaveAt = 0; beatState.outsideTick = 0;
  var rm = new THREE.Mesh(new THREE.TorusGeometry(radius, .1, 6, 72), new THREE.MeshBasicMaterial({ color: 0xffe3a4, transparent: true, opacity: .6 }));
  rm.rotation.x = -Math.PI / 2; rm.position.set(center[0], .08, center[1]); beatGroup.add(rm); beatState.ringMesh = rm;
  ring(2.2, 0xffe3a4, beatGroup, center[0], .09, center[1]);
  glowPillar(center[0], center[1], 0xffe3a4, beatGroup);
  spawnDefendWave();
}

function spawnDefendWave() {
  var bs = beatState, cfg = bs.cfg || {}; bs.wave++;
  var center = bs.center, types = cfg.guardTypes || ['grunt', 'grunt', 'archer'];
  var spots = cfg.spots || [[center[0] - 10, center[1] + 4], [center[0] + 10, center[1] + 3], [center[0] - 6, center[1] - 9], [center[0] + 7, center[1] - 8], [center[0], center[1] + 10]];
  var count = bs.wave >= 3 ? 4 : 3;
  for (var i = 0; i < count; i++) {
    var p = spots[(i + bs.wave) % spots.length];
    var x = THREE.MathUtils.clamp(p[0] + (i % 2 ? 1.5 : -1.5), -22, 22), z = THREE.MathUtils.clamp(p[1], -9, 22);
    if (!validPosition(x, z)) { x = THREE.MathUtils.clamp(center[0] + (i % 2 ? 6 : -6), -18, 18); z = THREE.MathUtils.clamp(center[1] + (i < 2 ? 10 : -10), -8, 22); }
    spawnEnemy(x, z, false, types[(i + bs.wave - 1) % types.length]);
  }
  notify('Assault wave ' + bs.wave + ' of ' + bs.waves + ' · hold ' + (cfg.label || 'the line'));
  tone(130, .3, 'sawtooth', .04);
}

function updateDefend(dt) {
  var bs = beatState, cfg = bs.cfg || {};
  bs.remaining -= dt;
  var inside = enemies.filter(function (e) { return e.hp > 0 && !e.sideMark && Math.hypot(e.group.position.x - bs.center[0], e.group.position.z - bs.center[1]) < bs.radius + 1.2; });
  if (inside.length) bs.integrity -= inside.length * (cfg.drain || 2.4) * dt;
  else bs.integrity = Math.min(100, bs.integrity + dt * 0.8);
  var pd = Math.hypot(player.position.x - bs.center[0], player.position.z - bs.center[1]);
  if (pd > bs.radius + 0.4) {
    bs.integrity -= (cfg.outsideDrain != null ? cfg.outsideDrain : 1.8) * dt;
    bs.outsideTick -= dt;
    if (bs.outsideTick <= 0) { bs.outsideTick = 3; notify('Return to ' + (cfg.label || 'the line') + '! It cannot hold without you.'); }
  }
  if (bs.integrity <= 0) { bs.integrity = 0; restartBeat('We lost ' + (cfg.label || 'the line') + '.'); return; }
  if (bs.remaining <= 0) { bs.remaining = 0; completeBeat(); return; }
  var alive = enemies.some(function (e) { return e.hp > 0 && !e.sideMark; });
  if (!alive) {
    if (bs.wave < bs.waves) {
      if (!bs.nextWaveAt) bs.nextWaveAt = 1.4;
      bs.nextWaveAt -= dt;
      if (bs.nextWaveAt <= 0) { bs.nextWaveAt = 0; spawnDefendWave(); }
    }
  } else bs.nextWaveAt = 0;
  if (bs.ringMesh) {
    bs.ringMesh.material.opacity = .45 + Math.sin(worldTime * 3) * .15;
    bs.ringMesh.material.color.setHex(bs.integrity < 35 ? 0xff8a72 : 0xffe3a4);
  }
}

/* ---------- chase beat ---------- */
function setupChase(beat) {
  var cfg = beat.config || {}, st = cfg.start || [0, 8];
  beatState.path = (cfg.path && cfg.path.length) ? cfg.path : [[-10, 12], [10, 10], [11, -2], [-9, -4], [0, 4]];
  beatState.pathIdx = 0; beatState.pause = 0; beatState.speed = cfg.speed || 5.6;
  var runner = spawnEnemy(st[0], st[1], false, 'runner', { hp: cfg.hp || 110, name: cfg.name || 'Runner' });
  runner.runner = true; runner.cooldown = 999; runner.label = cfg.name || 'Runner';
  beatState.runner = runner;
  var escorts = cfg.escorts != null ? cfg.escorts : 2;
  for (var i = 0; i < escorts; i++) spawnEnemy(THREE.MathUtils.clamp(st[0] + (i % 2 ? 3.5 : -3.5), -20, 20), THREE.MathUtils.clamp(st[1] + 2 + i * 1.5, -8, 22), false, i % 2 ? 'archer' : 'grunt');
}

function updateChase() {
  var r = beatState.runner; if (!r) return;
  r.cooldown = 999;
  if (r.hp <= 0) { completeBeat(); }
}

function updateRunner(dt, r) {
  var bs = beatState, path = bs.path || []; if (!path.length || !r.group) return;
  r.cooldown = 999;
  if (bs.pause > 0) { bs.pause -= dt; r.rig.legs[0].rotation.x = 0; r.rig.legs[1].rotation.x = 0; return; }
  var target = path[bs.pathIdx % path.length];
  var g = r.group, dx = target[0] - g.position.x, dz = target[1] - g.position.z, d = Math.hypot(dx, dz);
  if (d < 1.3) { bs.pathIdx = (bs.pathIdx + 1) % path.length; bs.pause = .55; return; }
  var sp = (r.stun > 0 ? 0.3 : 1) * bs.speed;
  var nx = g.position.x + dx / d * sp * dt, nz = g.position.z + dz / d * sp * dt;
  if (validPosition(nx, nz)) { g.position.x = nx; g.position.z = nz; } else bs.pathIdx = (bs.pathIdx + 1) % path.length;
  g.rotation.y = Math.atan2(dx, dz);
  r.rig.legs[0].rotation.x = Math.sin(worldTime * 11 + r.phase) * .55; r.rig.legs[1].rotation.x = -Math.sin(worldTime * 11 + r.phase) * .55;
}

/* ---------- rival duel beat ---------- */
function setupDuel(beat) {
  var cfg = beat.config || {}, at = cfg.at || [0, 6];
  var ch = spawnEnemy(at[0], at[1], false, 'champion', { hp: cfg.hp || 210, name: cfg.name || 'Rival' });
  ch.mini = true; ch.label = cfg.name || 'Rival';
  beatState.champion = ch;
  $('bossName').textContent = (cfg.name || 'Rival') + ' · Rival';
  $('bossBar').style.width = '100%'; $('bossHud').style.display = 'block';
  notify('Rival duel · ' + (cfg.name || 'Rival'));
}

function updateDuel() {
  var ch = beatState.champion, cfg = beatState.cfg || {};
  if (!ch) return;
  if (ch.hp <= 0) { if ($('bossHud')) $('bossHud').style.display = 'none'; completeBeat(); return; }
  $('bossBar').style.width = Math.max(0, ch.hp / ch.max * 100) + '%';
}

function arcMiniPhase(e) {
  var cfg = beatState.cfg || {}, c = chapter();
  var adds = cfg.adds != null ? cfg.adds : 2, types = cfg.addTypes || ['grunt', 'archer'];
  for (var i = 0; i < adds; i++) {
    var off = (i % 2 ? 1 : -1) * (3.5 + i);
    var gx = THREE.MathUtils.clamp(e.group.position.x + off, -18, 18), gz = THREE.MathUtils.clamp(e.group.position.z + 2.5 + i * 1.5, -9, 22);
    if (!validPosition(gx, gz)) { gx = THREE.MathUtils.clamp(e.group.position.x + off, -18, 18); gz = THREE.MathUtils.clamp(e.group.position.z - 2.5, -9, 22); }
    spawnEnemy(gx, gz, false, types[i % types.length]);
  }
  var lines = [];
  if (cfg.midTaunt) lines.push({ n: cfg.name || 'Rival', t: cfg.midTaunt });
  if (cfg.midAlly) lines.push({ n: c.ally, t: cfg.midAlly });
  if (lines.length) showBeat(lines, 0, null);
}

function arcOnMiniDown() { /* completion is handled on the next beat update */ }

/* ---------- boss beat ---------- */
function arcPhaseLines(n) {
  var beats = arcBeats(), beat = beats[beats.length - 1] || {};
  var ph = (beat.phases && beat.phases[n - 1]) || {}, c = chapter(), out = [];
  if (ph.boss) out.push({ n: bossFullName(), t: ph.boss });
  if (ph.ally) out.push({ n: c.ally, t: ph.ally });
  if (!out.length && n === 2 && lore().rage) out.push({ n: bossFullName(), t: lore().rage });
  return out;
}

function beginConfrontationBeat(beat, resumed) {
  questStep = 3; bossPhaseIdx = 0;
  /* A short breath before the confrontation keeps a long chapter fair. */
  if (hp < 100) { hp = Math.min(100, hp + 40); notify('A breath before the storm · health restored'); }
  charge = Math.min(100, charge + 20); chi = 100;
  spawnBoss();
  updateQuest();
  saveCheckpoint();
  if (resumed) { notify('Checkpoint · ' + (beat.short || 'The confrontation')); return; }
  var lines = (beat.enter || []).slice();
  if (lore().bossLine) lines.push(lore().bossLine);
  lines.push({ n: chapter().ally, t: 'Use all four elements, ' + (avatar === 'aang' ? 'Aang' : 'Korra') + '. Dodge the red rings, and I will cover you.' });
  if (lines.length) showBeat(lines, 0, null);
}

function arcOnBossDown() {
  var beats = arcBeats(), beat = beats[beats.length - 1] || {};
  saveCheckpoint(true);
  if (beat.done && beat.done.length && mode === 'playing') showBeat(beat.done, 0, null);
}

/* ---------- quest tracker ---------- */
function beatCountText(beat) {
  var cfg = (beat && beat.config) || {}, bs = beatState || {};
  if (!beat) return '';
  if (beat.type === 'trial') {
    var done = (trialStones || []).filter(function (s) { return s.active; }).length;
    if (trialMode === 'flow') {
      var nxt = trialStones[trialOrder[trialNext]];
      return done + ' / 3 seals awakened · next: ' + (nxt ? nxt.label : 'the path');
    }
    return done + ' / 3 seals awakened';
  }
  if (beat.type === 'sabotage') return (bs.doneCount || 0) + ' / ' + ((cfg.spots || []).length) + ' ' + (cfg.plural || 'targets') + ' disabled';
  if (beat.type === 'investigate') return (bs.doneCount || 0) + ' / ' + ((cfg.spots || []).length) + ' clues read';
  if (beat.type === 'rescue') {
    var vs = bs.victims || [], saved = vs.filter(function (v) { return v.rescued || v.arrived; }).length, lost = vs.filter(function (v) { return v.lost; }).length;
    return saved + ' / ' + (vs.length || 3) + ' rescued' + (lost ? ' · ' + lost + ' lost' : '');
  }
  if (beat.type === 'escort') {
    var all = bs.allies || [], arr = all.filter(function (a) { return a.arrived; }).length, al = all.filter(function (a) { return a.lost; }).length;
    return arr + ' / ' + (all.length || 3) + ' through the gate' + (al ? ' · ' + al + ' lost' : '');
  }
  if (beat.type === 'defend') {
    var integ = bs.integrity != null ? bs.integrity : (cfg.integrity || 100), rem = bs.remaining != null ? bs.remaining : (cfg.duration || 26);
    return (cfg.label || 'the line') + ' ' + Math.max(0, Math.round(integ)) + '% · ' + Math.max(0, Math.ceil(rem)) + 's · Wave ' + (bs.wave || 0) + ' / ' + (cfg.waves || 3);
  }
  if (beat.type === 'chase') {
    var r = bs.runner; return r ? (cfg.label || cfg.name || 'Runner') + ' stamina ' + Math.max(0, Math.ceil(r.hp)) + ' / ' + r.max + ' · hit with bending' : 'Runner getting away';
  }
  if (beat.type === 'duel') {
    var ch = bs.champion; return (ch && ch.hp > 0) ? (cfg.name || 'Rival') + ' ' + Math.ceil(ch.hp) + ' / ' + ch.max + ' · rival duel' : 'Rival defeated';
  }
  if (beat.type === 'boss') return '⚔ ' + bossFullName() + ' · Phase ' + (bossPhaseIdx + 1) + ' / 3';
  return '';
}

function updateArcTracker() {
  var el = $('beatTrack'); if (!el) return;
  var c = chapter(), beats = arcBeats();
  var rows = [{ t: 'Meet ' + c.ally, idx: 0 }];
  beats.forEach(function (b, i) { rows.push({ t: b.short || b.title, idx: i + 1 }); });
  rows.push({ t: 'Spirit gate', idx: beats.length + 1 });
  var cur = questStep === 0 ? 0 : (questStep === 4 ? beats.length + 1 : arcBeatIndex);
  el.innerHTML = rows.map(function (r) {
    var cls = r.idx < cur ? 'done' : r.idx === cur ? 'current' : 'upcoming';
    var mark = cls === 'done' ? '✓' : cls === 'current' ? '●' : '○';
    return '<div class="beat-row ' + cls + '"><i>' + mark + '</i><span>' + r.t + '</span></div>';
  }).join('');
}

function updateQuest() {
  var c = chapter(), L = lore(), beat = currentBeat();
  var t = '', d = '', n = '';
  if (questStep === 0) {
    t = 'Find ' + c.ally;
    d = 'Follow the tall golden beacon to ' + c.ally + '. When you are close, press ' + keyLabel('interact') + ' to speak.';
    n = '◇ Golden beacon · ' + c.ally;
  } else if (questStep === 4 || !beat) {
    t = 'Resolution';
    d = 'Enter the spirit gate and speak with ' + c.ally + ' to close this chapter.';
    n = '◇ Spirit gate open at the far end of the path';
  } else if (beat.type === 'boss') {
    t = beat.title || 'The confrontation';
    d = 'Face ' + bossFullName() + '. Dodge the red warning rings, use every element, and watch for help from ' + c.ally + '.';
    n = beatCountText(beat);
  } else {
    t = beat.title || beat.short || 'Objective';
    d = beat.desc || '';
    n = beatCountText(beat);
  }
  $('questTitle').textContent = t;
  $('questDesc').textContent = d;
  $('questCount').textContent = n;
  updateArcTracker();
  updateBondBadge();
  var st = $('sideTrack');
  if (st) {
    var s = L.side;
    if (!s) st.innerHTML = '';
    else if (sideState === 0) st.innerHTML = '<b>OPTIONAL FAVOR</b>' + s.n + ' is nearby. Reward: +220 balance, +1 conviction, and a journal page.';
    else if (sideState === 1) st.innerHTML = '<b>SIDE FAVOR · ' + s.n.toUpperCase() + '</b>' + s.task + (sideKind === 'collect' ? ' · ' + sideFound + ' / 3 recovered (+60 balance each)' : '') + '<br>Return to ' + s.n + ' for +220 balance and journal lore.';
    else if (sideState === 2) st.innerHTML = '<b>SIDE FAVOR · READY</b>Return to ' + s.n + ' to claim +220 balance, +1 conviction, and journal lore.';
    else st.innerHTML = '<b>SIDE FAVOR · COMPLETE</b>' + s.n + ' remembers. +220 balance, +1 conviction, journal lore unlocked.';
  }
}

/* ---------- interactions ---------- */
function nearby() {
  var c = chapter(), bs = beatState || {}, cfg = bs.cfg || {};
  if (sideNpc && sideState === 0 && distance2(player, sideNpc.position.x, sideNpc.position.z) < 3.8) return { type: 'side', label: 'Speak with ' + subName() + ' · optional favor' };
  if (sideNpc && sideState === 2 && distance2(player, sideNpc.position.x, sideNpc.position.z) < 3.8) return { type: 'sideDone', label: 'Return to ' + subName() };
  if (questStep === 0 && ally && distance2(player, ally.position.x, ally.position.z) < 4.8) return { type: 'ally', label: 'Speak with ' + c.ally };
  if (questStep === 1 && typeof trialNearby === 'function') { var tn = trialNearby(); if (tn) return tn; }
  if ((bs.type === 'sabotage' || bs.type === 'investigate') && bs.items) {
    for (var i = 0; i < bs.items.length; i++) {
      var it = bs.items[i]; if (it.taken) continue;
      if (distance2(player, it.x, it.z) >= 3.5) continue;
      var guarded = enemies.some(function (e) { return e.hp > 0 && !e.sideMark && Math.hypot(e.group.position.x - it.x, e.group.position.z - it.z) < (cfg.guardRadius || 10.5); });
      if (bs.type === 'sabotage') {
        return guarded ? { type: 'arcGuarded', label: 'Clear the guards first', msg: 'Clear the guards before you ' + (cfg.verb || 'disable').toLowerCase() + ' the ' + (cfg.item || 'target') + '.' }
          : { type: 'arcItem', item: it, label: (cfg.verb || 'Disable') + ' ' + (cfg.item || 'target') };
      }
      return guarded ? { type: 'arcGuarded', label: 'Clear the guards first', msg: 'Clear the guards before you read this ' + (cfg.clue || 'clue') + '.' }
        : { type: 'arcItem', item: it, label: 'Read the ' + (cfg.clue || 'clue') };
    }
  }
  if (bs.type === 'rescue' && bs.victims) {
    for (var j = 0; j < bs.victims.length; j++) {
      var v = bs.victims[j]; if (v.rescued || v.lost) continue;
      if (distance2(player, v.group.position.x, v.group.position.z) >= 3.4) continue;
      var nearGuard = enemies.some(function (e) { return e.hp > 0 && !e.sideMark && e.group.position.distanceTo(v.group.position) < 6.2; });
      return nearGuard ? { type: 'arcGuarded', label: 'Drive off the attackers first', msg: 'Drive off the attackers before you guide ' + v.name + ' away.' }
        : { type: 'rescue', v: v, label: 'Guide ' + v.name + ' to safety' };
    }
  }
  if (questStep === 4 && distance2(player, 0, -31) < 5.2) return { type: 'portal', label: 'Complete chapter at the spirit gate' };
  var ad = arcData();
  if (ally && !optionalTalkDone && ad && ad.optionalTalk && arcBeatIndex >= 1 && questStep >= 1 && questStep <= 3 && distance2(player, ally.position.x, ally.position.z) < 3.1) {
    /* Offered in quiet moments, not while enemies are close. */
    var inDanger = enemies.some(function (e) { return e.hp > 0 && !e.sideMark && !e.runner && e.group.position.distanceTo(player.position) < 6; });
    if (!inDanger) return { type: 'allyChat', label: 'Talk with ' + c.ally + ' (optional)' };
  }
  return null;
}

function interact() {
  if (mode !== 'playing') return;
  var n = nearby(); if (!n) return;
  if (typeof tutorialEvent === 'function' && n.type !== 'arcGuarded') tutorialEvent('interact');
  if (n.type === 'ally') { tone(420, .3, 'sine', .06); allyDialog(); }
  else if (n.type === 'allyChat') allyOptionalTalk();
  else if (n.type === 'arcGuarded') notify(n.msg || n.label);
  else if (n.type === 'arcItem') interactItem(n.item);
  else if (n.type === 'rescue') rescueVictim(n.v);
  else if (n.type === 'side') sideStart();
  else if (n.type === 'sideDone') sideFinish();
  else if (n.type === 'portal') beginResolution();
  else if (n.type === 'trial' || n.type === 'trialWrong' || n.type === 'trialLocked') { if (typeof handleTrialInteract === 'function') handleTrialInteract(n); }
}

function allyOptionalTalk() {
  var ad = arcData(), c = chapter();
  if (!ad || !ad.optionalTalk || optionalTalkDone) return;
  optionalTalkDone = true; score += 40; charge = Math.min(100, charge + 12);
  recordJournal('Optional conversation with ' + c.ally + ' at ' + c.location + '.', 'note');
  updateQuest();
  showBeat(ad.optionalTalk, 0, null);
}

/* ---------- per-frame beat updates ---------- */
function updateTrialVisuals(dt) {
  trialStones.forEach(function (s) {
    s.crystal.rotation.y += dt * (s.active ? .5 : 1.5);
    s.crystal.position.y = 1.85 + Math.sin(worldTime * 2 + s.index) * (s.active ? .05 : .16);
    if (!s.active) {
      var isNext = trialMode !== 'flow' || s.index === trialOrder[trialNext];
      s.beacon.visible = isNext;
      s.ring.material.opacity = isNext ? .85 : .3;
    }
  });
  if (trialGate && trialGate.userData.wall) trialGate.userData.wall.material.opacity = .24 + Math.sin(worldTime * 2.2) * .08;
}

function updateBeat(dt) {
  var bs = beatState; if (!bs || !bs.type) return;
  if (bs.type === 'sabotage' || bs.type === 'investigate') {
    (bs.items || []).forEach(function (it) {
      if (it.taken) return;
      if (it.group.userData.spin) it.group.userData.spin.rotation.z += dt * 1.2;
      if (it.group.userData.cloth) it.group.userData.cloth.rotation.y = .15 + Math.sin(worldTime * 2.2 + it.x) * .18;
    });
  } else if (bs.type === 'rescue') updateRescue(dt);
  else if (bs.type === 'escort') updateEscort(dt);
  else if (bs.type === 'defend') updateDefend(dt);
  else if (bs.type === 'chase') updateChase();
  else if (bs.type === 'duel') updateDuel();
}

function updateMission(dt) {
  if (!player || !worldGroup) return;
  hudTick -= dt; allyAssistCd = Math.max(0, allyAssistCd - dt);

  /* Optional favor pickups and purge progress can advance during any beat. */
  if (sideState === 1 && sideKind === 'collect') {
    keepsakes.forEach(function (k) {
      if (k.taken) return;
      k.mesh.rotation.y += dt * 1.8;
      k.mesh.position.y = k.baseY + Math.sin(worldTime * 1.8 + k.x) * .14;
      if (distance2(player, k.x, k.z) < 2.8) {
        k.taken = true; k.group.visible = false; sideFound++; score += 60; charge = Math.min(100, charge + 8);
        burst(new THREE.Vector3(k.x, 1.1, k.z), 0xf2dca0, 14); tone(700, .25, 'sine', .06);
        if (sideFound >= 3) { sideState = 2; notify('Favor items recovered · return to ' + subName() + ' for your reward'); }
        else notify('Recovered ' + sideFound + ' / 3 · +60 balance · +8% Avatar charge');
        recordJournal('Favor item recovered for ' + subName() + ': ' + sideFound + ' of 3.', 'side');
        updateQuest();
      }
    });
  }
  if (sideState === 1 && sideKind === 'purge' && sideMarks.length && sideMarks.every(function (m) { return m.hp <= 0; })) {
    sideState = 2; notify('Stragglers cleared · return to ' + subName()); updateQuest();
  }
  if (sideNpc && sideNpc.userData.beaconGem) {
    sideNpc.userData.beaconGem.rotation.y += dt * 2.2;
    sideNpc.userData.beaconGem.position.y = 4.15 + Math.sin(worldTime * 2.4) * .16;
  }

  /* Companion reacts once per beat when the Avatar is badly hurt. */
  if (!beatDone && !beatRestarting && questStep >= 1 && questStep <= 3 && hp > 0 && hp < 28 && !allyWarned) {
    allyWarned = true;
    var beat = currentBeat();
    var wl = (beat && beat.allyWarn) || 'You are hurt! Fall back a step and let me cover you.';
    if (mode === 'playing') {
      /* The companion's rally is a short breather: a small heal and a moment of safety. */
      hp = Math.min(100, hp + 8); dodgeTime = Math.max(dodgeTime, .8);
      talk(chapter().ally, wl, null, null);
    }
  }

  if (questStep === 1 && trialStones.length) {
    updateTrialVisuals(dt);
    if (hudTick <= 0) { hudTick = .35; updateQuest(); }
  } else if (questStep === 2) {
    updateBeat(dt);
    if (hudTick <= 0) { hudTick = .3; updateQuest(); }
  } else if (questStep === 3) {
    if (hudTick <= 0) { hudTick = .3; updateQuest(); }
  }
  if (!beatDone && !beatRestarting && questStep >= 1 && questStep <= 3) tryAllyAssist();
}

function updateGuardLeashes(dt) {
  if (!enemies || !enemies.length) return;
  enemies.forEach(function (e) {
    if (!e.beatGuard || e.hp <= 0 || !e.group) return;
    var hx = e.guardX != null ? e.guardX : e.homeX, hz = e.guardZ != null ? e.guardZ : e.homeZ;
    if (hx == null) return;
    var dx = e.group.position.x - hx, dz = e.group.position.z - hz, d = Math.hypot(dx, dz);
    var maxR = e.guardR != null ? e.guardR : 11.0;
    /* Each guard group defends its own objective instead of piling onto the player. */
    if (d > maxR) {
      var pull = Math.min(1, (d - maxR) / Math.max(.001, d) + 0.06);
      e.group.position.x -= dx * pull;
      e.group.position.z -= dz * pull;
    }
    var pd = e.group.position.distanceTo(player.position);
    if (pd > 13) e.cooldown = Math.max(e.cooldown, .8);
  });
}

function postMission(dt) {
  if (!player || !worldGroup || mode !== 'playing') return;
  updateGuardLeashes(dt);
  if (beatState && beatState.type === 'chase' && beatState.runner && beatState.runner.hp > 0) updateRunner(dt, beatState.runner);
  if (ally && questStep >= 1) updateAllyFollow(dt);
}

/* Important choices must never be skipped by Esc or the Continue button. */
var baseCloseDialogArc = closeDialog;
closeDialog = function () {
  if (typeof dialogAwaitingChoice !== 'undefined' && dialogAwaitingChoice) return;
  baseCloseDialogArc();
};

/* ---------- resolution ---------- */
function beginResolution() {
  if (resolutionStarted || questStep !== 4) return;
  resolutionStarted = true;
  var c = chapter(), L = lore(), next = nextChapterInfo(), arc = arcData() || {};
  (L.codex || []).forEach(function (e, i) { unlockCodex(avatar + '-' + c.title + '-' + i, e.t, e.d); });
  var sideLine = sideState === 3 ? 'Your optional favor for ' + subName() + ' is complete and recorded in the journal.' : 'The optional favor for ' + subName() + ' remains open in the world for another visit.';
  recordJournal('Chapter complete: ' + c.title + '. ' + c.outro + ' ' + (next ? 'Next: ' + next.title + '.' : 'This book is complete.'), 'chapter');
  if (sideState !== 3 && L.side) recordJournal('Optional favor not completed this visit: ' + L.side.task + ' for ' + L.side.n + '. You can replay the chapter to finish it.', 'side');
  var avatarName = avatar === 'aang' ? 'Aang' : 'Korra';
  var allyLine = (bond ? bondReaction('victory') + ' ' : '') + 'We opened the road together. ' + c.outro;
  var threadLine = 'Spirit thread: ' + spiritThread() + (next ? ' Next, ' + next.title + ' waits at ' + next.location + '.' : ' This book is complete. Choose another book when you are ready.');
  var lines = [{ n: c.ally, t: allyLine }];
  (arc.hook || []).forEach(function (l) { lines.push(l); });
  lines.push({ n: avatarName, t: threadLine + ' ' + sideLine });
  showBeat(lines, 0, finishChapter);
}

/* ---------- journal ---------- */
function openJournal(from) { journalReturn = from || 'menu'; renderJournal(); showScreen('journal'); }
function closeJournal() { showScreen(journalReturn || 'menu'); }

function renderJournal() {
  var keys = Object.keys(codexAll);
  var list = $('journalList');
  if (list) {
    var L = lore(), s = L.side, html = '';
    var info = BOND_INFO[bond];
    var sideText = !s ? 'No optional favor in this chapter.' : sideState === 0 ? s.n + ' waits near the start · ' + s.task + ' · Reward: +220 balance, +1 conviction, journal page' : sideState === 1 ? s.task + ' · ' + (sideKind === 'collect' ? sideFound + ' / 3 recovered' : 'in progress') : sideState === 2 ? 'Items complete. Speak with ' + s.n + ' to claim the reward.' : 'Complete for ' + s.n + ' · lore unlocked';
    var beat = currentBeat(), beatLine = questStep === 0 ? 'Meeting ' + chapter().ally : questStep === 4 ? 'Spirit gate' : (beat ? (beat.title || beat.short) : 'In progress');
    html += '<article class="journal-current"><span class="codex-era">' + (avatar === 'aang' ? 'AANG' : 'KORRA') + ' · ACTIVE CHAPTER</span><h4>' + chapter().title + '</h4>' +
      '<p><b>Objective:</b> ' + ($('questDesc').textContent || 'Choose a chapter from a book.') + '</p>' +
      '<p><b>Progress:</b> ' + beatLine + ' · ' + ($('questCount').textContent || 'Not started') + '</p>' +
      '<p><b>Companion path:</b> ' + (info ? info.name + ' — ' + info.effect : 'No choice made yet.') + '</p>' +
      '<p><b>Optional favor:</b> ' + sideText + '</p>' +
      '<p><b>Spirit thread:</b> ' + spiritThread() + '</p></article>';
    if (journalTrail.length) {
      html += journalTrail.slice(0, 14).map(function (j) {
        return '<article class="codex-entry journal-trail"><span class="codex-era">RECENT · ' + j.chapter.toUpperCase() + '</span><p>' + j.text + '</p></article>';
      }).join('');
    }
    html += keys.map(function (k) {
      var e = codexAll[k];
      return '<article class="codex-entry"><span class="codex-era">' + (e.era === 'korra' ? 'KORRA' : 'AANG') + ' · LORE</span><h4>' + e.title + '</h4><p>' + (e.text || '') + '</p></article>';
    }).join('');
    if (!journalTrail.length && !keys.length) html += '<p class="empty">No lore recovered yet. Speak with companions, read the clues and finish chapters to fill these pages.</p>';
    list.innerHTML = html;
  }
  var stats = $('journalStats');
  if (stats) {
    stats.innerHTML = '<div><b>' + Object.keys(completed).length + '</b><span>BOOKS COMPLETED</span></div>' +
      '<div><b>' + conviction + '</b><span>CONVICTION</span></div>' +
      '<div><b>' + keys.length + '</b><span>LORE FOUND</span></div>' +
      '<div><b>' + score.toLocaleString() + '</b><span>BALANCE</span></div>';
  }
}

/* ---------- saving and results ---------- */
function saveGame() {
  saved = { avatar: avatar, bookIndex: bookIndex, chapterIndex: chapterIndex, score: score, conviction: conviction, insight: insight };
  try {
    localStorage.setItem('twoErasSave', JSON.stringify(saved));
    localStorage.setItem('twoErasComplete', JSON.stringify(completed));
    localStorage.setItem('twoErasJournal', JSON.stringify(journalTrail));
  } catch (e) {}
  /* Pausing or returning to the menu refreshes the current beat checkpoint so optional progress made mid-beat is kept. */
  if (!sessionSavingCheckpoint && (mode === 'playing' || mode === 'pause') && questStep < 4 && (arcBeatIndex >= 1 || sideState > 0 || optionalTalkDone)) {
    var current = readCheckpoint();
    if (!(current && current.cleared && current.key === chapterKey())) saveCheckpoint();
  }
}

function continueGame() {
  if (!saved.avatar) { notify('No saved journey yet. Choose New journey.'); showScreen('selection'); return; }
  avatar = saved.avatar;
  bookIndex = saved.bookIndex || 0;
  chapterIndex = saved.chapterIndex || 0;
  score = saved.score || 0;
  conviction = saved.conviction || 0;
  insight = Object.keys(codexAll).length;
  initAudio();
  loadChapter(true);
}

function nextButtonLabel() {
  return chapterIndex < 2 ? 'Next chapter →' : bookIndex < 3 ? 'Next book →' : 'Choose another book →';
}

function finishChapter() {
  score += 300;
  if (sideState === 3) score += 120;
  if (chapterIndex === 2) completed[avatar + bookIndex] = true;
  (lore().codex || []).forEach(function (e, i) { unlockCodex(avatar + '-' + chapter().title + '-' + i, e.t, e.d); });
  clearCheckpoint();
  saveGame();
  var c = chapter(), next = nextChapterInfo();
  var epi = (typeof BOOK_EPILOGUE !== 'undefined' && chapterIndex === 2) ? BOOK_EPILOGUE[campaign[avatar][bookIndex].name] : '';
  $('resultEyebrow').textContent = chapterIndex === 2 ? 'Book complete' : 'Chapter complete';
  $('resultTitle').textContent = c.title;
  $('resultText').textContent = c.outro + (epi ? ' ' + epi : '') + (next ? ' Next: ' + next.title + ' — ' + next.location + '.' : ' This book is complete. Choose another book or era.');
  $('resultScore').textContent = '+' + (score - chapterScore);
  $('resultTime').textContent = formatTime(elapsed);
  var journalLine = $('resultJournal');
  if (journalLine) {
    var pages = (lore().codex || []).map(function (e) { return '"' + e.t + '"'; }).join(', ');
    journalLine.textContent = 'Journal updated: ' + (pages || 'chapter recap') + '. ' +
      (bond ? 'Companion path: ' + BOND_INFO[bond].name + '. ' : '') +
      (sideState === 3 ? 'Optional favor complete (+120 bonus balance).' : 'Optional favor left open for a replay.') +
      (next ? ' ' + next.label + ': ' + next.title + '.' : '');
  }
  $('resultNext').textContent = nextButtonLabel();
  $('resultNext').onclick = nextChapter;
  showScreen('result');
  tone(520, .6, 'sine', .08);
}

/* A defeat returns to the last story beat instead of erasing a long chapter. */
gameOver = function () {
  dead = true;
  var cp = readCheckpoint(), has = !!(cp && cp.key === chapterKey() && cp.beat > 0);
  var beatName = has ? (cp.cleared ? 'Spirit gate' : ((arcBeats()[cp.beat - 1] || {}).short || 'the last beat')) : '';
  $('resultEyebrow').textContent = 'Even an Avatar must rise again';
  $('resultTitle').textContent = 'Find your balance';
  $('resultText').textContent = 'A moment lost is not a journey ended. Return to the last checkpoint, use water to slow your foes, and dodge or jump before their warning circles erupt.';
  $('resultJournal').textContent = has ? 'Your journal is safe. The checkpoint at "' + beatName + '" will be restored.' : 'Your journal is safe. Retry from the chapter start.';
  $('resultScore').textContent = score - chapterScore;
  $('resultTime').textContent = formatTime(elapsed);
  $('resultNext').textContent = has ? 'Return to checkpoint' : 'Retry chapter';
  $('resultNext').onclick = function () { if (has) loadChapter(true); else { score = chapterScore; loadChapter(false); } };
  showScreen('result');
};

/* ---------- minimap ---------- */
function drawMap() {
  var ctx = $('minimap').getContext('2d'), s = 1.55;
  ctx.clearRect(0, 0, 200, 200);
  ctx.fillStyle = '#0c2933'; ctx.fillRect(0, 0, 200, 200);
  ctx.save(); ctx.translate(100, 100);
  ctx.strokeStyle = '#a0c8cb20';
  for (var i = 25; i < 150; i += 25) { ctx.beginPath(); ctx.arc(0, 0, i, 0, 7); ctx.stroke(); }
  function dot(x, z, c, r, glow) {
    if (glow) { ctx.fillStyle = glow; ctx.beginPath(); ctx.arc((x - player.position.x) * s, (z - player.position.z) * s, r + 4, 0, 7); ctx.fill(); }
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc((x - player.position.x) * s, (z - player.position.z) * s, r, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#83b1b51c';
  ctx.fillRect((-4 - player.position.x) * s, (-48 - player.position.z) * s, 8 * s, 90 * s);

  var bs = beatState || {}, cfg = bs.cfg || {};
  if (questStep === 0 && ally) dot(ally.position.x, ally.position.z, '#ffe3a4', 5.5, '#ffe3a455');
  if (questStep === 1 && trialStones.length) {
    ctx.strokeStyle = 'rgba(228,197,135,.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo((-4.7 - player.position.x) * s, (-11 - player.position.z) * s); ctx.lineTo((4.7 - player.position.x) * s, (-11 - player.position.z) * s); ctx.stroke();
    trialStones.forEach(function (st) {
      if (st.active) return;
      var isNext = trialMode !== 'flow' || st.index === trialOrder[trialNext];
      dot(st.x, st.z, isNext ? '#ffe3a4' : '#6c9da3', isNext ? 4.5 : 3, isNext ? '#ffe3a444' : null);
    });
  }
  if ((bs.type === 'sabotage' || bs.type === 'investigate') && bs.items) {
    bs.items.forEach(function (it) { if (!it.taken) dot(it.x, it.z, bs.type === 'investigate' ? '#c9b6ff' : '#ffb27a', 4.5, '#ffffff22'); });
  }
  if (bs.type === 'rescue') {
    (bs.victims || []).forEach(function (v) { if (!v.rescued && !v.lost) dot(v.group.position.x, v.group.position.z, '#a8e6a8', 4); });
    if (bs.safe) dot(bs.safe[0], bs.safe[1], '#d7f3c1', 4, '#d7f3c133');
  }
  if (bs.type === 'escort') {
    (bs.allies || []).forEach(function (a) { if (!a.arrived && !a.lost) dot(a.group.position.x, a.group.position.z, '#a8e6a8', 4); });
    if (bs.exit) dot(bs.exit[0], bs.exit[1], '#d7f3c1', 4, '#d7f3c133');
  }
  if (bs.type === 'defend' && bs.center) dot(bs.center[0], bs.center[1], '#ffe3a4', 6.5, '#ffe3a433');
  if (bs.type === 'chase' && bs.runner && bs.runner.hp > 0) dot(bs.runner.group.position.x, bs.runner.group.position.z, '#ff9c86', 5.5, '#ff9c8655');
  if (bs.type === 'duel' && bs.champion && bs.champion.hp > 0) dot(bs.champion.group.position.x, bs.champion.group.position.z, '#f6bc7f', 5.5, '#f6bc7f55');
  if (ally && questStep >= 1 && questStep <= 3) dot(ally.position.x, ally.position.z, '#ffe3a4', 3);
  if (sideNpc && sideState !== 3) dot(sideNpc.position.x, sideNpc.position.z, '#f1d18c', 3.5);
  if (sideState === 1 && sideKind === 'collect') keepsakes.forEach(function (k) { if (!k.taken) dot(k.x, k.z, '#f2d99a', 3); });
  if (sideState === 1 && sideKind === 'purge') sideMarks.forEach(function (m) { if (m.hp > 0) dot(m.group.position.x, m.group.position.z, '#f1d18c', 3); });
  enemies.forEach(function (e) { if (e.hp > 0) dot(e.group.position.x, e.group.position.z, (e.boss || e.mini) ? '#f6bc7f' : '#ec8d7e', (e.boss || e.mini) ? 5 : 2.5); });
  if (questStep === 4) dot(0, -31, '#d7f3c1', 5.5, '#d7f3c155');
  ctx.rotate(-player.rotation.y);
  ctx.fillStyle = '#fff1ce';
  ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(-4, -5); ctx.lineTo(4, -5); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#d9d4b4'; ctx.font = '11px Inter'; ctx.fillText('N', 96, 16);
}

/* ---------- engine hook ---------- */
var engineUpdateGame = updateGame;
updateGame = function (dt) {
  if (mode === 'playing') updateMission(dt);
  engineUpdateGame(dt);
  if (mode === 'playing') postMission(dt);
};

