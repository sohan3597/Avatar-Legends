/* Avatar: Legends of Two Eras — story systems, part one.
   Dialogue with choices, staged quest flow, elemental trials, side favors,
   enemy archetypes and multi-phase bosses.
   Loaded after the engine, so these declarations replace the originals. */

var civilians = [], echoes = [], keepsakes = [], sideMarks = [], sideNpc = null;
var sideState = 0, sideKind = 'collect', sideFound = 0, questKind = 'relics';
var waveCount = 0, waveTimer = 2, holdTimer = 0, echoFound = 0, bossPhaseIdx = 0;
var conviction = 0, insight = 0, codexAll = {}, journalReturn = 'menu', storyBeatShown = false;
var missionEnded = false, sideNpcRig = null;
var bond = '', choiceMade = false, midReacted = false, coverageDone = false;
var journalTrail = [];
var dialogAwaitingChoice = false;

try { codexAll = JSON.parse(localStorage.getItem('twoErasCodex') || '{}'); } catch (e) { codexAll = {}; }
try { journalTrail = JSON.parse(localStorage.getItem('twoErasJournal') || '[]') || []; } catch (e) { journalTrail = []; }

/* Quest stages: 0 opening, 1 elemental trial, 2 encounter, 3 confrontation, 4 resolution. */
var BOND_INFO = {
  conviction: { name: 'Conviction', effect: 'Your bending deals +15% damage. Your companion sees that you act on what you believe.' },
  heal: { name: 'Compassion', effect: 'You take 20% less damage. Your companion trusts you to protect people first.' },
  charge: { name: 'Resolve', effect: 'Bending builds Avatar charge 25% faster. Your companion sees you steady under pressure.' }
};

function lore() { return (typeof STORY !== 'undefined' && STORY[chapter().title]) || {}; }
function subName() { var s = lore().side; return s ? s.n : 'a traveler'; }
function chapterKey() { return avatar + ':' + bookIndex + ':' + chapterIndex; }
function featuredElement() {
  if (avatar === 'aang') return [1, 2, 3, 0][bookIndex] || 0;
  return [0, 1, 0, 2][bookIndex] || 0;
}
function spiritThread() {
  return (typeof SPIRIT_THREADS !== 'undefined' && SPIRIT_THREADS[chapter().title]) ||
    'Every choice bends the spirit of the world. Balance is not a destination. It is the way you walk.';
}

function recordJournal(text, kind) {
  if (!text) return;
  journalTrail.unshift({ key: chapterKey(), chapter: chapter().title, text: text, kind: kind || 'note', at: Date.now() });
  if (journalTrail.length > 36) journalTrail.length = 36;
  try { localStorage.setItem('twoErasJournal', JSON.stringify(journalTrail)); } catch (e) {}
}

function unlockCodex(id, title, text) {
  if (!title || codexAll[id]) return;
  codexAll[id] = { title: title, text: text || '', era: avatar };
  insight++;
  try { localStorage.setItem('twoErasCodex', JSON.stringify(codexAll)); } catch (e) {}
  notify('JOURNAL UPDATED · ' + title);
}

function setBond(e) {
  bond = BOND_INFO[e] ? e : 'conviction';
  choiceMade = true;
}

function applyEffect(e) {
  setBond(e);
  var info = BOND_INFO[bond];
  if (bond === 'heal') { hp = Math.min(100, hp + 30); notify('COMPASSION · Health restored by 30 · You take 20% less damage'); }
  else if (bond === 'charge') { charge = Math.min(100, charge + 35); notify('RESOLVE · Avatar charge +35% · Charge builds 25% faster'); }
  else { conviction++; notify('CONVICTION +1 · Your bending deals +15% damage'); }
  recordJournal('You chose the path of ' + info.name + '. ' + info.effect, 'choice');
}

function bondReaction(stage) {
  var lines = {
    conviction: {
      trial: 'You picked the direct road. Good. Keep your feet under you, and I will keep beside you.',
      victory: 'You did not hesitate when it mattered. I saw that.'
    },
    heal: {
      trial: 'You looked to the people first. That is why they will trust us with the road ahead.',
      victory: 'You kept the most vulnerable people alive. That is a victory of its own.'
    },
    charge: {
      trial: 'You are steady. I can feel it in the air. Let us use that calm.',
      victory: 'You held your ground and kept a clear head. The hard part is still ahead.'
    }
  };
  var set = lines[bond] || lines.conviction;
  return set[stage] || set.trial;
}

/* ---------- dialogue ---------- */
function talk(name, text, cb, choices) {
  if (typeof mode !== 'undefined') mode = 'dialog';
  mouseFire = false;
  $('dialog').style.display = 'block';
  $('dialogName').textContent = name;
  $('dialogText').textContent = text;
  dialogCallback = cb || null;
  dialogAwaitingChoice = !!(choices && choices.length);
  var box = $('dialogChoices'); if (box) box.innerHTML = '';
  var cont = $('dialogContinue'); if (cont) cont.style.display = (choices && choices.length) ? 'none' : 'inline-block';
  if (choices && choices.length && box) {
    choices.forEach(function (o, i) {
      var b = document.createElement('button');
      b.className = 'choice';
      b.innerHTML = '<b>' + o.t + '</b><span>' + o.r + '</span>';
      b.onclick = function () { chooseOption(o, i); };
      box.appendChild(b);
    });
  }
  $('interactPrompt').style.display = 'none';
  if (typeof syncTutorial === 'function') syncTutorial();
  tone(300, .12, 'sine', .03);
}

function chooseOption(o, i) {
  dialogAwaitingChoice = false;
  applyEffect(o.e);
  if (o.codex && o.codex.t) unlockCodex('choice-' + chapter().title + '-' + i, o.codex.t, o.codex.d);
  $('dialogChoices').innerHTML = '';
  $('dialogContinue').style.display = 'inline-block';
  $('dialogName').textContent = chapter().ally;
  $('dialogText').textContent = o.r;
  updateBondBadge();
  tone(540, .22, 'sine', .05);
}

function showBeat(list, i, done) {
  if (!list || i >= list.length) return done();
  talk(list[i].n, list[i].t, function () { showBeat(list, i + 1, done); });
}

function midBeat(next) {
  var m = lore().mid;
  var showAntagonist = function () {
    if (m && !storyBeatShown) { storyBeatShown = true; talk(m.n, m.t, next); }
    else next();
  };
  /* A short companion reaction makes the earlier choice audible before the turn. */
  if (bond && !midReacted && chapter().ally) {
    midReacted = true;
    talk(chapter().ally, bondReaction('victory'), showAntagonist);
  } else showAntagonist();
}

function allyDialog() {
  var L = lore(), c = chapter();
  var beats = (L.beats && L.beats.length) ? L.beats : [{ n: c.ally, t: c.talk }];
  showBeat(beats, 0, function () {
    if (L.choice && L.choice.o && L.choice.o.length) {
      talk(c.ally, (L.choice.ask || 'The moment waits for you.') + ' Choose how you will begin.', startObjective, L.choice.o);
    } else startObjective();
  });
}

function updateBondBadge() {
  var bb = $('bondBadge');
  if (!bb) return;
  var info = BOND_INFO[bond];
  if (!info) { bb.innerHTML = ''; bb.style.display = 'none'; return; }
  bb.style.display = 'block';
  bb.innerHTML = '<b>' + info.name.toUpperCase() + ' PATH</b>' + info.effect;
}

/* ---------- quest tracker ---------- */
function trialName() { return (typeof ELEMENT_TRIAL !== 'undefined' && ELEMENT_TRIAL[featuredElement()]) || { name: 'Element', word: 'Air' }; }

function updateQuest() {
  var c = chapter(), L = lore(), t = '', d = '', n = '';
  if (questStep === 0) {
    t = 'Find ' + c.ally;
    d = 'Follow the tall golden beacon to ' + c.ally + '. When you are close, press ' + keyLabel('interact') + ' to speak.';
    n = '◇ Golden beacon · ' + c.ally;
  } else if (questStep === 1) {
    var tn = trialName();
    t = 'Trial of ' + tn.name;
    if (typeof trialStones === 'undefined' || !trialStones.length) {
      d = 'Wake three ' + tn.name + ' seals using ' + tn.word + 'bending.';
      n = '0 / 3 seals awakened';
    } else {
      var done = trialStones.filter(function (s) { return s.active; }).length;
      if (trialMode === 'flow') {
        d = 'Follow the glowing current in order. Select ' + tn.word + ' (key ' + (featuredElement() + 1) + '), then press ' + keyLabel('interact') + ' at the lit seal.';
        var nextStone = trialStones[trialOrder[trialNext]];
        n = done + ' / 3 seals awakened · next: ' + (nextStone ? nextStone.label : 'the path');
      } else {
        d = 'Wake all three ' + tn.word + ' seals. Select ' + tn.word + ' (key ' + (featuredElement() + 1) + '), stand in a ring, and press ' + keyLabel('interact') + ' at each seal.';
        n = done + ' / 3 seals awakened';
      }
    }
  } else if (questStep === 2) {
    t = L.goal || 'Secure the way';
    if (questKind === 'relics') { d = 'Defeat the guards, then press ' + keyLabel('interact') + ' at the three balance seals.'; n = sealCount + ' / 3 seals recovered'; }
    else if (questKind === 'hunt') { d = 'Break the ambush. Every scattered wave must fall.'; n = Math.min(waveCount, 3) + ' / 3 waves broken'; }
    else if (questKind === 'escort') { d = 'Keep the road clear. The refugees cannot pass while enemies are close.'; n = civilians.filter(function (x) { return x.arrived; }).length + ' / 3 through the gate'; }
    else if (questKind === 'investigate') { d = 'Find each spirit echo and listen to what it remembers.'; n = echoFound + ' / 3 echoes read'; }
    else if (questKind === 'siege') { d = 'Hold the line. Do not let the assault break you.'; n = '⏱ ' + Math.max(0, Math.ceil(holdTimer)) + 's remaining'; }
    else if (questKind === 'duel') { d = 'Break the vanguard that guards the challenger, then face ' + c.boss + '.'; n = '⚔ Clear the vanguard · ' + c.boss + ' waits'; }
    else { d = 'The confrontation is at hand.'; n = '⚔ ' + c.boss; }
  } else if (questStep === 3) {
    t = 'The confrontation';
    d = (questKind === 'duel' ? 'Face ' + c.boss + '. Read the warning rings, dodge, and use every element.' : 'Face ' + c.boss + '. Dodge the red warning rings and use all four elements.');
    n = '⚔ ' + c.boss + ' · ' + (bossPhaseIdx === 0 ? 'Phase 1 / 3' : 'Phase ' + (bossPhaseIdx + 1) + ' / 3');
  } else {
    t = 'Resolution';
    d = 'Enter the spirit gate and speak with ' + c.ally + ' to close this chapter.';
    n = '◇ Spirit gate at the far end of the path';
  }
  $('questTitle').textContent = t;
  $('questDesc').textContent = d;
  $('questCount').textContent = n;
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

/* ---------- interaction ---------- */
function nearby() {
  var c = chapter();
  if (sideNpc && sideState === 0 && distance2(player, sideNpc.position.x, sideNpc.position.z) < 3.8) return { type: 'side', label: 'Speak with ' + subName() + ' · optional favor' };
  if (sideNpc && sideState === 2 && distance2(player, sideNpc.position.x, sideNpc.position.z) < 3.8) return { type: 'sideDone', label: 'Return to ' + subName() };
  if (questStep === 0 && distance2(player, ally.position.x, ally.position.z) < 4.8) return { type: 'ally', label: 'Speak with ' + c.ally };
  if (questStep === 1 && typeof trialNearby === 'function') {
    var tn = trialNearby();
    if (tn) return tn;
  }
  if (questStep === 2) {
    if (questKind === 'relics') {
      for (var i = 0; i < seals.length; i++) {
        var s = seals[i];
        if (s.taken) continue;
        if (distance2(player, s.x, s.z) >= 3.4) continue;
        var guarded = enemies.some(function (e) { return e.hp > 0 && Math.hypot(e.group.position.x - s.x, e.group.position.z - s.z) < 10.5; });
        return { type: guarded ? 'guarded' : 'seal', s: s, label: guarded ? 'Defeat the nearby guards first' : 'Recover balance seal' };
      }
    }
    if (questKind === 'investigate') {
      for (var j = 0; j < echoes.length; j++) {
        var e2 = echoes[j];
        if (!e2.inspected && distance2(player, e2.x, e2.z) < 3.4) return { type: 'echo', e: e2, label: 'Read the spirit echo' };
      }
    }
  }
  if (questStep === 4 && distance2(player, 0, -31) < 4.6) return { type: 'portal', label: 'Complete chapter at the spirit gate' };
  return null;
}

function interact() {
  if (mode !== 'playing') return;
  var n = nearby();
  if (!n) return;
  if (n.type === 'ally') {
    tone(420, .3, 'sine', .06);
    if (typeof tutorialEvent === 'function') tutorialEvent('interact');
    allyDialog();
  }
  else if (n.type === 'guarded') notify('Clear the guards before recovering this seal.');
  else if (n.type === 'seal') {
    var s = n.s;
    s.taken = true; s.group.visible = false; sealCount++; score += 150;
    charge = Math.min(100, charge + 18); hp = Math.min(100, hp + 24); chi = 100;
    burst(new THREE.Vector3(s.x, 1.5, s.z), 0xd8ecac, 28);
    tone(620, .4, 'sine', .1);
    notify('Balance seal recovered · +150 balance · Health restored · ' + sealCount + ' / 3');
    recordJournal('Recovered balance seal ' + sealCount + ' of 3 at ' + chapter().location + '.', 'trial');
    updateQuest();
    if (sealCount >= 3) midBeat(beginConfrontation);
  }
  else if (n.type === 'echo') { if (typeof tutorialEvent === 'function') tutorialEvent('interact'); inspectEcho(n.e); }
  else if (n.type === 'side') { if (typeof tutorialEvent === 'function') tutorialEvent('interact'); sideStart(); }
  else if (n.type === 'sideDone') { if (typeof tutorialEvent === 'function') tutorialEvent('interact'); sideFinish(); }
  else if (n.type === 'portal') { if (typeof tutorialEvent === 'function') tutorialEvent('interact'); beginResolution(); }
  else if (n.type === 'trial' || n.type === 'trialWrong' || n.type === 'trialLocked') {
    if (typeof handleTrialInteract === 'function') handleTrialInteract(n);
  }
}

/* ---------- enemy archetypes ---------- */
var ENEMY_STATS = {
  grunt: { hp: 54, speed: 2.5, dmg: 8 },
  archer: { hp: 40, speed: 2.1, dmg: 7 },
  brute: { hp: 108, speed: 1.75, dmg: 12 },
  sapper: { hp: 46, speed: 2.6, dmg: 6 },
  runner: { hp: 110, speed: 2.6, dmg: 0 },
  champion: { hp: 210, speed: 2.2, dmg: 12 }
};

function spawnEnemy(x, z, boss, type, opts) {
  type = type || 'grunt';
  opts = opts || {};
  var stats = ENEMY_STATS[type] || { hp: 50, speed: 2.4, dmg: 10 };
  var rig = createPerson(boss || type === 'champion' ? 'boss' : 'enemy'), g = rig.group;
  g.position.set(x, 0, z);
  if (boss) g.scale.setScalar(1.3); else if (type === 'brute') g.scale.setScalar(1.16); else if (type === 'champion') g.scale.setScalar(1.22); else if (type === 'runner') g.scale.setScalar(1.04);
  worldGroup.add(g);
  var max = opts.hp || (boss ? 420 : stats.hp);
  var health = new THREE.Group(); g.add(health); health.position.y = boss ? 3.1 : type === 'champion' ? 2.95 : 2.7;
  var back = new THREE.Mesh(new THREE.PlaneGeometry(1, .08), new THREE.MeshBasicMaterial({ color: 0x253f48 }));
  health.add(back);
  var bar = new THREE.Mesh(new THREE.PlaneGeometry(.96, .055), new THREE.MeshBasicMaterial({ color: boss || type === 'champion' ? 0xf2b68e : 0xf5d6a0 }));
  bar.position.z = .01; health.add(bar);
  var e = { group: g, rig: rig, hp: max, max: max, boss: !!boss, type: type, speed: stats.speed, dmg: stats.dmg, cooldown: 1 + Math.random() * 2, stun: 0, health: health, bar: bar, phase: Math.random() * 6, attack: 0, p1: false, p2: false, mini: false, mid: false, runner: false, sideMark: false, label: opts.name || '' };
  enemies.push(e);
  return e;
}

function bossFullName() { return (typeof BOSS_LABEL !== 'undefined' && BOSS_LABEL[chapter().title]) || chapter().boss; }
function setBossHud() {
  var label = bossFullName();
  $('bossName').textContent = label + ' · Phase ' + Math.min(3, bossPhaseIdx + 1) + ' / 3';
}

function spawnBoss() {
  bossSpawned = true;
  bossPhaseIdx = 0;
  spawnEnemy(0, -31, true, 'boss');
  $('bossHud').style.display = 'block';
  setBossHud();
  $('bossBar').style.width = '100%';
  burst(new THREE.Vector3(0, 2, -31), 0xf5b489, 36);
  tone(110, .6, 'sawtooth', .05);
}

function enemyShot(e, dir, speed) {
  speed = speed || 11;
  var color = chapter().biome === 'spirit' ? 0xcfa0fc : 0xffa37c;
  var g = ball(e.boss ? .32 : .2, new THREE.MeshBasicMaterial({ color: color }), e.group.position.x, 1.3, e.group.position.z);
  shots.push({ group: g, vel: dir.clone().multiplyScalar(speed), life: 4, enemy: true, damage: e.boss ? 17 : (e.dmg || 10), radius: .35 });
}

function warnAttack(e) {
  var radius = e.boss ? 3.3 : 1.8;
  var g = new THREE.Mesh(new THREE.RingGeometry(.1, radius, 32), new THREE.MeshBasicMaterial({ color: 0xf07962, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }));
  g.rotation.x = -Math.PI / 2; g.position.set(player.position.x, .14, player.position.z);
  worldGroup.add(g);
  warnings.push({ mesh: g, time: e.boss ? .95 : .85, radius: radius, damage: e.boss ? 23 : (e.dmg || 13), e: e });
}

function clearWarnings() {
  warnings.forEach(function (w) { if (w.mesh) { worldGroup.remove(w.mesh); w.mesh.geometry.dispose(); w.mesh.material.dispose(); } });
  warnings.length = 0;
}

function bossPhase(e, n) {
  var L = lore();
  bossPhaseIdx = n;
  shake = .4;
  if (n === 1) {
    spawnEnemy(e.group.position.x + 4, e.group.position.z + 1, false, 'brute');
    spawnEnemy(e.group.position.x - 4, e.group.position.z - 1, false, 'archer');
  } else {
    for (var i = 0; i < 3; i++) warnAttack(e);
  }
  setBossHud();
  burst(e.group.position.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xffb27a, 44, 1.6);
  tone(95, .5, 'sawtooth', .06);
  var lines = (typeof arcPhaseLines === 'function') ? arcPhaseLines(n) : [];
  if (!lines || !lines.length) {
    lines = [{ n: bossFullName(), t: n === 1 ? 'You are stronger than the last one. It will not be enough.' : (L.rage || 'Enough!') }];
  }
  /* A story beat between phases: the antagonist speaks, then the companion answers. */
  showBeat(lines, 0, null);
}

function hurtEnemy(e, damage, el, origin) {
  if (e.hp <= 0) return;
  /* The choice of path has a real combat effect. */
  if (!e.boss && bond === 'conviction') damage *= 1.15;
  if (e.boss && bond === 'conviction') damage *= 1.15;
  e.hp -= damage;
  e.bar.scale.x = Math.max(0, e.hp / e.max);
  e.stun = el === 1 ? 1.5 : el === 0 ? .5 : .12;
  if (el === 0) {
    var d = e.group.position.clone().sub(player.position); d.y = 0; d.normalize();
    e.group.position.addScaledVector(d, e.boss ? .5 : 2.6);
  }
  burst(e.group.position.clone().add(new THREE.Vector3(0, 1.4, 0)), elementColors[el], el === 2 ? 18 : 10);
  charge = Math.min(100, charge + damage * (bond === 'charge' ? .22 * 1.25 : .22));
  shake = Math.max(shake, el === 2 ? .13 : .05);
  if (e.boss || e.mini) {
    $('bossBar').style.width = Math.max(0, e.hp / e.max * 100) + '%';
    if (e.hp > 0) {
      var r = e.hp / e.max;
      if (e.boss) {
        if (r < .64 && !e.p1) { e.p1 = true; bossPhase(e, 1); }
        else if (r < .3 && !e.p2) { e.p2 = true; bossPhase(e, 2); }
      } else if (r < .5 && !e.mid) {
        e.mid = true;
        if (typeof arcMiniPhase === 'function') arcMiniPhase(e);
      }
    }
  }
  if (e.hp <= 0) {
    worldGroup.remove(e.group);
    score += e.boss ? 700 : e.mini ? 280 : 100;
    charge = Math.min(100, charge + 9);
    tone(e.boss ? 180 : 320, .2, 'triangle', .06);
    if (e.boss) {
      bossDefeated = true; questStep = 4;
      $('bossHud').style.display = 'none';
      /* The fall of the antagonist ends the fight cleanly: no stray attack can kill the player during the resolution walk. */
      clearWarnings();
      enemies.forEach(function (o) { if (o !== e && o.hp > 0) { o.hp = 0; if (o.group.parent) worldGroup.remove(o.group); } });
      shots.forEach(function (s) { if (s.enemy && s.group && s.group.parent) worldGroup.remove(s.group); });
      shots.length = 0;
      makePortal();
      recordJournal('Confrontation resolved: ' + bossFullName() + ' was defeated at ' + chapter().location + '. The spirit gate is open.', 'boss');
      updateQuest();
      notify('The way is clear. Enter the spirit gate.');
      if (typeof arcOnBossDown === 'function') arcOnBossDown(e);
    } else if (e.mini) {
      $('bossHud').style.display = 'none';
      if (typeof arcOnMiniDown === 'function') arcOnMiniDown(e);
    } else if (enemies.filter(function (x) { return x.hp > 0 && !x.boss && !x.sideMark; }).length === 0) {
      notify('The guards have fallen.');
    }
  }
}

/* ---------- mission start ---------- */
function beginConfrontation() {
  if (questStep >= 3) return;
  questStep = 3; bossPhaseIdx = 0;
  /* The encounter is over when the confrontation starts. Clear stragglers so the duel is fair and readable. */
  enemies.forEach(function (o) { if (o.hp > 0 && !o.boss) { o.hp = 0; worldGroup.remove(o.group); } });
  if (typeof clearWarnings === 'function') clearWarnings();
  shots.forEach(function (s) { if (s.enemy && s.group) worldGroup.remove(s.group); });
  shots.length = 0;
  /* A short breath between the encounter and the confrontation keeps a long chapter fair. */
  if (hp < 100) { hp = Math.min(100, hp + 40); notify('A breath before the storm · health restored'); }
  charge = Math.min(100, charge + 20);
  spawnBoss();
  var L = lore();
  updateQuest();
  if (L.bossLine) talk(L.bossLine.n, L.bossLine.t, null, null);
}

function spawnWave() {
  waveCount++;
  for (var i = 0; i < 3; i++) {
    var a = Math.random() * 6.28, r = 13 + Math.random() * 4;
    var x = THREE.MathUtils.clamp(player.position.x + Math.cos(a) * r, -30, 30);
    var z = THREE.MathUtils.clamp(player.position.z + Math.sin(a) * r, -34, 26);
    /* Keep the first ambush inside the walkable area on the near side of the old barrier. */
    spawnEnemy(x, z, false, i === 2 ? 'archer' : 'grunt');
  }
  burst(player.position.clone().add(new THREE.Vector3(0, 1, 0)), 0xffb28a, 16, 1.2);
  tone(140, .3, 'sawtooth', .04);
}

function spawnCivilians() {
  civilians = [];
  for (var i = 0; i < 3; i++) {
    var rig = createPerson('villager'), g = rig.group;
    g.position.set(-2.6 + i * 2.6, 0, 18);
    g.rotation.y = Math.PI;
    worldGroup.add(g);
    var ui = new THREE.Group(); g.add(ui); ui.position.y = 2.55;
    ui.add(new THREE.Mesh(new THREE.PlaneGeometry(.7, .06), new THREE.MeshBasicMaterial({ color: 0x253f48 })));
    var fill = new THREE.Mesh(new THREE.PlaneGeometry(.66, .04), new THREE.MeshBasicMaterial({ color: 0x9fe0a8 }));
    fill.position.z = .01; ui.add(fill);
    civilians.push({ group: g, rig: rig, hp: 100, max: 100, bar: fill, ui: ui, phase: Math.random() * 6, arrived: false, lost: false });
  }
  notify('Refugees on the road · keep the way clear');
}

function setupEchoes() {
  echoes = [];
  if (questKind !== 'investigate') return;
  var spots = [[-13, 5], [14, -6], [-9, -20]];
  spots.forEach(function (p, i) {
    var x = p[0], z = p[1];
    var g = new THREE.Group(); g.position.set(x, 0, z); worldGroup.add(g);
    glowPillar(0, 0, 0xbca8f2, g);
    var m = new THREE.Mesh(new THREE.TorusGeometry(.72, .05, 6, 32), new THREE.MeshBasicMaterial({ color: 0xd7c8ff, transparent: true, opacity: .85 }));
    m.position.y = 1.6; m.rotation.x = Math.PI / 2; g.add(m);
    g.visible = false;
    echoes.push({ x: x, z: z, index: i, group: g, ring: m, inspected: false });
  });
}

function inspectEcho(e) {
  if (e.inspected) return;
  e.inspected = true; echoFound++;
  var L = lore();
  var frag = (L.echoes && L.echoes[e.index]) || 'The echo fades before it can take shape.';
  var entry = (L.codex && L.codex[Math.min(e.index, L.codex.length - 1)]) || null;
  score += 80; charge = Math.min(100, charge + 12);
  burst(new THREE.Vector3(e.x, 1.4, e.z), 0xd7c8ff, 26);
  tone(660, .35, 'sine', .07);
  if (entry) unlockCodex(avatar + '-echo-' + chapter().title + '-' + e.index, entry.t, entry.d);
  recordJournal('Spirit echo ' + echoFound + ' of 3 read: ' + frag, 'echo');
  updateQuest();
  talk('Spirit echo', frag, function () {
    if (echoFound >= 3) midBeat(beginConfrontation);
  }, null);
}

/* ---------- side favors ---------- */
function setupSide() {
  var s = lore().side;
  sideNpc = null; keepsakes = []; sideMarks = []; sideState = 0; sideFound = 0;
  if (!s) return;
  sideKind = s.k || 'collect';
  var rig = createPerson('villager'), g = rig.group;
  g.position.set(-6.2, 0, 20.2); g.rotation.y = .6;
  worldGroup.add(g);
  var halo = ring(1.05, 0xf3d99b, g); halo.position.y = .05;
  var beacon = glowPillar(0, 0, 0xf3d99b, g);
  var gem = new THREE.Mesh(new THREE.OctahedronGeometry(.24), new THREE.MeshBasicMaterial({ color: 0xffe4a8 }));
  gem.position.y = 4.15; g.add(gem);
  g.userData.beaconGem = gem;
  sideNpc = g; sideNpcRig = rig;
  if (sideKind === 'collect') {
    [[-20, 10], [19, 14], [-16, -14]].forEach(function (p) {
      var k = new THREE.Group(); k.position.set(p[0], 0, p[1]); worldGroup.add(k);
      var m = mesh(new THREE.OctahedronGeometry(.34), new THREE.MeshStandardMaterial({ color: 0xf6e3b0, emissive: 0xc9a45c, emissiveIntensity: .7, roughness: .3 }), 0, 1.05, 0, k);
      ring(1.05, 0xf2d99f, k);
      k.visible = false;
      keepsakes.push({ x: p[0], z: p[1], group: k, mesh: m, baseY: 1.05, taken: false });
    });
  }
}

function sideStart() {
  var s = lore().side; if (!s) return;
  showBeat([{ n: s.n, t: s.t + ' (Reward: 220 balance, 1 conviction, and a new journal page.)' }], 0, function () {
    sideState = 1; sideFound = 0;
    if (sideKind === 'collect') keepsakes.forEach(function (k) { k.group.visible = true; });
    else {
      var spots = [[-20, 10], [19, 14], [-16, -14], [-22, -2]];
      spots.forEach(function (p, idx) { var m = spawnEnemy(p[0], p[1], false, 'brute'); m.sideMark = true; m.sideSpot = idx; sideMarks.push(m); });
      notify('Stragglers marked · clear them out');
    }
    recordJournal('Optional favor accepted for ' + s.n + ': ' + s.task + '.', 'side');
    updateQuest();
    notify('Favor accepted · ' + s.task + ' · markers on your map');
  });
}

function sideFinish() {
  var s = lore().side; if (!s) return;
  sideState = 3; score += 220; conviction++;
  if (s.codex) unlockCodex(avatar + '-side-' + chapter().title, s.codex.t, s.codex.d);
  recordJournal('Side favor complete for ' + s.n + ': ' + s.task + '. Reward: +220 balance, +1 conviction, and the journal page "' + (s.codex ? s.codex.t : 'Favor') + '".', 'side');
  updateQuest();
  tone(620, .5, 'sine', .08);
  notify('SIDE FAVOR COMPLETE · +220 balance · +1 conviction · journal page unlocked');
  talk(s.n, s.done || 'You have done more than you know.', null, null);
}

function failMission(title, text) {
  if (missionEnded) return;
  missionEnded = true; dead = true;
  $('resultEyebrow').textContent = 'The road turns';
  $('resultTitle').textContent = title;
  $('resultText').textContent = text;
  $('resultJournal').textContent = 'Your journal is saved at the last checkpoint.';
  $('resultScore').textContent = score - chapterScore;
  $('resultTime').textContent = formatTime(elapsed);
  $('resultNext').textContent = 'Retry chapter';
  $('resultNext').onclick = function () { score = chapterScore; loadChapter(); };
  showScreen('result');
}
