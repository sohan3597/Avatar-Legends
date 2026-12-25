/* Avatar: Legends of Two Eras — character codex and presentation layer.
   Adds a rotating 3D character gallery, book prologues with antagonist
   rosters, and swaps the ally model to the chapter's actual companion. */

var codexScene = null, codexCamera = null, codexModel = null, codexPedestal = null;
var codexYaw = .6, codexPitch = .18, codexDragging = false, codexLastX = 0, codexLastY = 0, codexSpin = true;
var codexCurrent = 'aang', codexReturn = 'menu';

function initCodexScene() {
  if (codexScene) return;
  codexScene = new THREE.Scene();
  codexScene.background = new THREE.Color(0x081820);
  codexScene.fog = new THREE.Fog(0x081820, 7, 15);
  codexCamera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, .1, 60);

  codexScene.add(new THREE.HemisphereLight(0xdff6ff, 0x24333a, 1.5));
  var key = new THREE.DirectionalLight(0xffe9c4, 2.4);
  key.position.set(3, 5, 4);
  key.castShadow = true;
  codexScene.add(key);
  var rim = new THREE.DirectionalLight(0x8fd8ea, 1.5);
  rim.position.set(-4, 3, -5);
  codexScene.add(rim);
  var fill = new THREE.DirectionalLight(0xffb27a, .7);
  fill.position.set(-2, 1, 4);
  codexScene.add(fill);

  codexPedestal = new THREE.Group();
  var disc = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, .12, 40), new THREE.MeshStandardMaterial({ color: 0x1d3a44, roughness: .7, metalness: .3 }));
  disc.position.y = -.06;
  codexPedestal.add(disc);
  var ring = new THREE.Mesh(new THREE.TorusGeometry(1.18, .02, 6, 64), new THREE.MeshBasicMaterial({ color: 0xe4c587, transparent: true, opacity: .8 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = .02;
  codexPedestal.add(ring);
  codexScene.add(codexPedestal);
}

function showCharacter(id) {
  initCodexScene();
  if (!CHARACTERS[id]) id = 'aang';
  codexCurrent = id;
  if (codexModel) {
    codexModel.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { m.dispose(); });
    });
    codexScene.remove(codexModel);
    codexModel = null;
  }
  var rig = buildCharacter(id);
  codexModel = rig.group;
  codexModel.rotation.y = 0;
  codexModel.position.y = 0;
  codexScene.add(codexModel);
  codexYaw = .6;

  var d = CHARACTERS[id];
  $('codexName').textContent = d.name;
  $('codexRole').textContent = d.title;
  $('codexBio').textContent = d.bio || '';
  var tags = [];
  tags.push(d.role === 'villain' ? 'Antagonist' : d.role === 'hero' ? 'Team Avatar' : d.role === 'mook' ? 'Soldiers' : d.role === 'neutral' ? 'The world' : 'Supporting');
  tags.push(d.era === 'korra' ? 'Legend of Korra' : 'Last Airbender');
  if (d.book && d.book !== '—') tags.push('Book: ' + d.book);
  $('codexMeta').innerHTML = tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');
  highlightCodexButton();
}

function renderCodexList() {
  var groups = [
    ['Aang — Team Avatar', function (d) { return d.role === 'hero' && d.era === 'aang'; }],
    ['Aang — Antagonists', function (d) { return d.role === 'villain' && d.era === 'aang'; }],
    ['Korra — Team Avatar', function (d) { return d.role === 'hero' && d.era === 'korra'; }],
    ['Korra — Antagonists', function (d) { return d.role === 'villain' && d.era === 'korra'; }],
    ['Supporting characters', function (d) { return d.role === 'side'; }],
    ['Soldiers & spirits', function (d) { return d.role === 'mook' || d.role === 'neutral'; }]
  ];
  var html = '';
  groups.forEach(function (g) {
    var ids = Object.keys(CHARACTERS).filter(function (k) { return g[1](CHARACTERS[k]); });
    if (!ids.length) return;
    html += '<div class="codex-group">' + g[0] + '</div>';
    ids.forEach(function (k) {
      var d = CHARACTERS[k];
      html += '<button class="codex-item' + (k === codexCurrent ? ' active' : '') + '" data-id="' + k + '" onclick="showCharacter(\'' + k + '\')"><i style="background:#' + d.cloth.toString(16).padStart(6, '0') + '"></i>' + d.name + '</button>';
    });
  });
  $('codexList').innerHTML = html;
}

function highlightCodexButton() {
  var items = document.querySelectorAll('#codexList .codex-item');
  for (var i = 0; i < items.length; i++) items[i].classList.toggle('active', items[i].getAttribute('data-id') === codexCurrent);
}

function codexOrder() {
  return Object.keys(CHARACTERS);
}

function cycleCharacter(dir) {
  var list = codexOrder();
  var i = list.indexOf(codexCurrent);
  if (i < 0) i = 0;
  i = (i + dir + list.length) % list.length;
  showCharacter(list[i]);
}

function openCodex(from, id) {
  codexReturn = from || (mode === 'playing' ? 'pause' : 'menu');
  initCodexScene();
  renderCodexList();
  showCharacter(id || codexCurrent);
  showScreen('codex');
}

function closeCodex() {
  showScreen(codexReturn || 'menu');
}

/* ---------------- book selection with prologue and antagonists ---------------- */
function renderBooks() {
  $('bookEra').textContent = avatar === 'aang' ? 'THE LAST AIRBENDER' : 'THE LEGEND OF KORRA';
  $('bookHeading').textContent = 'The journey of ' + (avatar === 'aang' ? 'Aang' : 'Korra');
  $('bookGrid').innerHTML = campaign[avatar].map(function (b, i) {
    var arc = BOOK_ARCS[b.name] || {};
    var villains = (arc.villains || []).map(function (v) {
      var d = CHARACTERS[v]; if (!d) return '';
      return '<span class="foe" onclick="event.stopPropagation();openCodex(\'books\',\'' + v + '\')">' + d.name + '</span>';
    }).join('');
    return '<button class="book-card" onclick="chooseBook(' + i + ')" style="background:linear-gradient(150deg,' + b.color + '22,#102a34)">' +
      (completed[avatar + i] ? '<span class="completed">✓ COMPLETE</span>' : '') +
      '<span class="book-number">' + (b.original ? 'ORIGINAL EPILOGUE' : 'BOOK ' + ['I', 'II', 'III', 'IV'][i]) + '</span>' +
      '<div class="book-glyph" style="color:' + b.color + '">' + b.glyph + '</div>' +
      '<h3>' + b.name + '</h3>' +
      '<p class="book-theme">' + (arc.theme || '') + '</p>' +
      '<div class="book-foes">' + villains + '</div>' +
      '<div class="choose">' + (completed[avatar + i] ? 'REPLAY BOOK' : 'OPEN BOOK') + ' →</div>' +
      '</button>';
  }).join('');
  showScreen('books');
}

function chooseBook(i) {
  bookIndex = i; chapterIndex = 0; score = 0;
  loadChapter();
}

/* "Load saved journey" opens chapter select for the saved Avatar instead of
   silently resuming, so a finished or half-finished campaign can be re-entered
   at any book. */
function loadSaved() {
  if (!saved.avatar) {
    notify('No saved journey yet. Choose New journey.');
    showScreen('selection');
    return;
  }
  avatar = saved.avatar;
  bookIndex = saved.bookIndex || 0;
  chapterIndex = saved.chapterIndex || 0;
  score = saved.score || 0;
  conviction = saved.conviction || 0;
  renderBooks();
}

/* ---------------- ally model ---------------- */
function chapterAllyId() {
  var L = (typeof lore === 'function') ? lore() : {};
  var first = (L.beats && L.beats[0]) ? L.beats[0].n : '';
  return ALLY_BY_SPEAKER[first] || (avatar === 'aang' ? 'katara' : 'tenzin');
}

function rebuildAlly() {
  if (!ally || !worldGroup) return;
  var pos = ally.position.clone(), rot = ally.rotation.y;
  worldGroup.remove(ally);
  var rig = buildCharacter(chapterAllyId());
  ally = rig.group;
  ally.position.copy(pos);
  ally.rotation.y = rot;
  worldGroup.add(ally);
}

/* ---------------- input for the turntable ---------------- */
(function () {
  var stage = document.getElementById('codexStage');
  if (!stage) return;
  stage.addEventListener('pointerdown', function (e) {
    codexDragging = true; codexLastX = e.clientX; codexLastY = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', function (e) {
    if (!codexDragging) return;
    codexYaw -= (e.clientX - codexLastX) * .008;
    codexPitch = THREE.MathUtils.clamp(codexPitch + (e.clientY - codexLastY) * .004, -.2, .5);
    codexLastX = e.clientX; codexLastY = e.clientY;
  });
  stage.addEventListener('pointerup', function () { codexDragging = false; });
  stage.addEventListener('pointercancel', function () { codexDragging = false; });
})();

window.addEventListener('keydown', function (e) {
  if (mode === 'codex' && e.code === 'Escape') closeCodex();
});

/* ---------------- render loop with the codex branch ---------------- */
function loop(time) {
  requestAnimationFrame(loop);
  var dt = Math.min((time - lastTime) / 1000, .04) || .016;
  lastTime = time;
  worldTime += dt;

  if (mode === 'codex' && codexScene) {
    if (codexModel && codexSpin && !codexDragging) codexModel.rotation.y += dt * .22;
    var radius = 5.0;
    codexCamera.position.set(Math.sin(codexYaw) * radius, 1.35 + codexPitch * 1.6, Math.cos(codexYaw) * radius);
    codexCamera.lookAt(-.1, 1.12, 0);
    renderer.render(codexScene, codexCamera);
    return;
  }

  if (mode === 'playing') updateGame(dt);
  for (var i = particles.length - 1; i >= 0; i--) {
    var p = particles[i];
    p.life -= dt;
    p.mesh.position.addScaledVector(p.vel, dt);
    p.vel.y -= dt * 3;
    p.mesh.scale.setScalar(Math.max(.001, p.size * p.life));
    if (p.life <= 0) { worldGroup.remove(p.mesh); particles.splice(i, 1); }
  }
  if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) $('toast').classList.remove('show'); }
  if (worldGroup) {
    for (var w = 0; w < worldGroup.children.length; w++) {
      var m = worldGroup.children[w];
      if (m.userData.ambient) { m.position.y += Math.sin(worldTime + m.userData.phase) * dt * .12; m.position.x += dt * .08; }
    }
  }
  if (player) {
    if (['menu', 'selection', 'books', 'extras', 'settings', 'journal'].indexOf(mode) >= 0) {
      var a = worldTime * .035;
      camera.position.set(26 + Math.sin(a) * 7, 12, 36 + Math.cos(a) * 4);
      camera.lookAt(0, 3, -8);
      camInitialized = false;
    } else if (mode === 'intro') {
      camera.position.lerp(new THREE.Vector3(9, 5, 32), dt * 2);
      camera.lookAt(0, 1.7, 17);
      camInitialized = false;
    } else {
      updateCamera(dt);
    }
  }
  renderer.render(scene, camera);
}

window.addEventListener('resize', function () {
  if (codexCamera) {
    codexCamera.aspect = innerWidth / innerHeight;
    codexCamera.updateProjectionMatrix();
  }
});
