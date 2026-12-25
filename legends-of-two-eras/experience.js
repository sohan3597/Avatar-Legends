/* Avatar: Legends of Two Eras — onboarding, controls and accessibility layer.
   Key rebinding, camera options, reduced shake, and a short optional tutorial
   that teaches the controls in context and disappears once each skill is used. */

var BINDABLE = [
  { id: 'forward', label: 'Move forward', def: 'KeyW' },
  { id: 'back', label: 'Move back', def: 'KeyS' },
  { id: 'left', label: 'Strafe left', def: 'KeyA' },
  { id: 'right', label: 'Strafe right', def: 'KeyD' },
  { id: 'turnLeft', label: 'Turn left (camera + Avatar)', def: 'ArrowLeft' },
  { id: 'turnRight', label: 'Turn right (camera + Avatar)', def: 'ArrowRight' },
  { id: 'tiltUp', label: 'Tilt camera up', def: 'ArrowUp' },
  { id: 'tiltDown', label: 'Tilt camera down', def: 'ArrowDown' },
  { id: 'bend', label: 'Bend (auto-targets nearest foe)', def: 'KeyF' },
  { id: 'interact', label: 'Interact', def: 'KeyE' },
  { id: 'dodge', label: 'Dodge', def: 'ShiftLeft' },
  { id: 'jump', label: 'Jump', def: 'Space' },
  { id: 'avatar', label: 'Avatar State', def: 'KeyR' }
];
var keymap = {};
var rebindAction = null;
var reducedShake = false;
var tutorialEnabled = true, tutorialDone = false;
var tutorialActive = false, tutorialStep = 0, tutorialMastered = {};
var tutorialStart = null, tutorialTurnAcc = 0, tutorialMoveFlag = false;

BINDABLE.forEach(function (b) { keymap[b.id] = b.def; });

function storageGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function storageSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

function loadControlSettings() {
  var savedMap = storageGet('twoErasKeymap');
  if (savedMap) {
    try {
      var m = JSON.parse(savedMap);
      BINDABLE.forEach(function (b) { if (typeof m[b.id] === 'string') keymap[b.id] = m[b.id]; });
    } catch (e) {}
  }
  var sh = storageGet('twoErasReducedShake'); reducedShake = sh === '1';
  var se = storageGet('twoErasSensitivity'); if (se) sensitivity = Math.min(2, Math.max(.3, parseFloat(se) || 1));
  var te = storageGet('twoErasTutorialEnabled'); tutorialEnabled = te !== '0';
  tutorialDone = storageGet('twoErasTutorialDone') === '1';
}

function saveKeymap() { storageSet('twoErasKeymap', JSON.stringify(keymap)); }

function codeLabel(code) {
  if (!code) return '—';
  var named = { Space: 'Space', ShiftLeft: 'Shift', ShiftRight: 'Shift', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', ControlLeft: 'Ctrl', ControlRight: 'Ctrl', AltLeft: 'Alt', AltRight: 'Alt', Enter: 'Enter', Backspace: 'Backspace', Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Tab: 'Tab', CapsLock: 'Caps Lock' };
  if (named[code]) return named[code];
  if (/^Key[A-Z]$/.test(code)) return code.slice(3);
  if (/^Digit[0-9]$/.test(code)) return code.slice(5);
  if (/^Numpad[0-9]$/.test(code)) return 'Num ' + code.slice(6);
  return code;
}

function keyLabel(action) { return codeLabel(keymap[action]); }

function actionMatches(action, code) {
  var k = keymap[action];
  if (!k) return false;
  if (action === 'dodge' && (k === 'ShiftLeft' || k === 'ShiftRight')) return code === 'ShiftLeft' || code === 'ShiftRight';
  return k === code;
}

/* Holds are read from the raw keys map; bindings are checked at read time. */
function downKey(action) {
  var k = keymap[action];
  if (!k) return false;
  if (action === 'dodge' && (k === 'ShiftLeft' || k === 'ShiftRight')) return !!(keys.ShiftLeft || keys.ShiftRight);
  return !!keys[k];
}

function moveKeyText() {
  return [keymap.forward, keymap.left, keymap.back, keymap.right].map(codeLabel).join(' ');
}

function updateHelpText() {
  var m = $('menuControls');
  if (m) m.textContent = moveKeyText() + ' to move · ← → / ↑ ↓ to turn and tilt · Left click or ' + keyLabel('bend') + ' to Bend (auto-targets nearest foe) · ' + keyLabel('interact') + ' to interact';
  var hud = $('hudHints');
  if (hud) hud.innerHTML =
    '<div><kbd>' + moveKeyText() + '</kbd> Move <kbd>' + keyLabel('jump') + '</kbd> Jump</div>' +
    '<div><kbd>Left click / ' + keyLabel('bend') + '</kbd> Bend · auto-targets nearest foe</div>' +
    '<div><kbd>' + keyLabel('dodge') + '</kbd> Dodge <kbd>' + keyLabel('interact') + '</kbd> Interact <kbd>' + keyLabel('turnLeft') + ' ' + keyLabel('turnRight') + '</kbd> Turn <kbd>' + keyLabel('tiltUp') + ' ' + keyLabel('tiltDown') + '</kbd> Camera</div>';
  var pause = $('pauseControls');
  if (pause) pause.innerHTML =
    '<div><b>' + moveKeyText() + '</b>Move the Avatar relative to the camera</div>' +
    '<div><b>Left click / ' + keyLabel('bend') + '</b>Bend — auto-targets the nearest foe</div>' +
    '<div><b>1–4 / Element icons</b>Switch element: Air · Water · Earth · Fire</div>' +
    '<div><b>' + keyLabel('dodge') + ' / ' + keyLabel('jump') + ' / ' + keyLabel('interact') + '</b>Dodge · Jump · Interact</div>' +
    '<div><b>' + keyLabel('turnLeft') + ' ' + keyLabel('turnRight') + ' / ' + keyLabel('tiltUp') + ' ' + keyLabel('tiltDown') + '</b>Turn the Avatar and orbit camera / Tilt the camera</div>' +
    '<div><b>' + keyLabel('avatar') + ' · Avatar State</b>Empower all elements at full charge</div>';
  var guide = $('extrasGuide');
  if (guide) guide.innerHTML =
    'Move: <b>' + moveKeyText() + '</b> · Turn Avatar and camera: <b>' + keyLabel('turnLeft') + ' ' + keyLabel('turnRight') + '</b> · Tilt camera: <b>' + keyLabel('tiltUp') + ' ' + keyLabel('tiltDown') + '</b> · ' +
    'Bend (left click or <b>' + keyLabel('bend') + '</b>): auto-targets the nearest foe · Elements: <b>1–4</b> · Dodge: <b>' + keyLabel('dodge') + '</b> · Jump: <b>' + keyLabel('jump') + '</b> · Interact: <b>' + keyLabel('interact') + '</b> · Avatar State: <b>' + keyLabel('avatar') + '</b> · Pause: <b>Esc</b>.<br>' +
    'Touch screens: use the joystick and action buttons, tap the interaction prompt, and drag the world to orbit. Gamepad is not supported. Saved progress stays in this browser.';
  var sg = $('settingsGuide');
  if (sg) sg.innerHTML =
    '<b>Quick guide</b> · Move: ' + moveKeyText() + ' · Turn Avatar and camera: ' + keyLabel('turnLeft') + ' ' + keyLabel('turnRight') + ' · Tilt camera: ' + keyLabel('tiltUp') + ' ' + keyLabel('tiltDown') + ' · Bend (auto-targets nearest foe): left click or ' + keyLabel('bend') + ' · Elements: 1–4 · Dodge: ' + keyLabel('dodge') + ' · Jump: ' + keyLabel('jump') + ' · Interact: ' + keyLabel('interact') + ' · Avatar State: ' + keyLabel('avatar') + ' · Esc pauses.';
}

function renderKeySettings() {
  var box = $('keyBindList');
  if (!box) return;
  box.innerHTML = BINDABLE.map(function (b) {
    var waiting = rebindAction === b.id;
    return '<div class="bind-row"><span>' + b.label + '</span><button type="button" class="bind-btn' + (waiting ? ' waiting' : '') + '" onclick="startRebind(\'' + b.id + '\')" aria-label="Rebind ' + b.label + '">' + (waiting ? 'Press a key…' : codeLabel(keymap[b.id])) + '</button></div>';
  }).join('');
}

function startRebind(action) {
  rebindAction = action;
  var st = $('bindStatus'); if (st) st.textContent = 'Press a key for "' + (BINDABLE.filter(function (b) { return b.id === action; })[0] || {}).label + '". Press Esc to cancel.';
  renderKeySettings();
}

function cancelRebind() {
  rebindAction = null;
  var st = $('bindStatus'); if (st) st.textContent = 'Click a key button, then press the key you want to use.';
  renderKeySettings();
}

function applyRebind(code) {
  var action = rebindAction;
  if (!action) return;
  var reserved = ['Escape', 'Tab', 'F5', 'F11', 'F12', 'MetaLeft', 'MetaRight', 'ContextMenu'].indexOf(code) >= 0 || /^Digit[1-4]$/.test(code);
  if (reserved) {
    var st = $('bindStatus'); if (st) st.textContent = 'That key is reserved. Press another key, or Esc to cancel.';
    return;
  }
  var old = keymap[action];
  /* If another action used this key, give it the key that was just freed. */
  BINDABLE.forEach(function (b) {
    if (b.id !== action && keymap[b.id] === code) keymap[b.id] = old;
  });
  keymap[action] = code;
  rebindAction = null;
  saveKeymap();
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  var st2 = $('bindStatus'); if (st2) st2.textContent = 'Key saved. All control hints now show your binding.';
  renderKeySettings();
  updateHelpText();
  if (typeof notify === 'function') notify('Controls updated · ' + codeLabel(code));
}

window.addEventListener('keydown', function (e) {
  if (!rebindAction) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (e.code === 'Escape') { cancelRebind(); return; }
  applyRebind(e.code);
}, true);

/* ---------- settings ---------- */
function toggleTutorial() {
  tutorialEnabled = !tutorialEnabled;
  storageSet('twoErasTutorialEnabled', tutorialEnabled ? '1' : '0');
  if (!tutorialEnabled) tutorialActive = false;
  else if (!tutorialDone) { tutorialActive = true; tutorialStep = 0; tutorialMastered = {}; }
  $('tutorialSetting').textContent = tutorialEnabled ? 'ON' : 'OFF';
  syncTutorial();
  if (typeof updateHelpText === 'function') updateHelpText();
  var note = $('tutorialNote');
  if (note) note.textContent = tutorialEnabled ? (tutorialDone ? 'Tutorial complete. Use Replay tutorial to see the prompts again.' : 'Tutorial prompts appear during play until you use each control.') : 'Tutorial prompts are hidden.';
}

function replayTutorial() {
  tutorialDone = false;
  tutorialEnabled = true;
  storageSet('twoErasTutorialDone', '0');
  storageSet('twoErasTutorialEnabled', '1');
  tutorialActive = true; tutorialStep = 0; tutorialMastered = {}; tutorialStart = null; tutorialTurnAcc = 0;
  var ts = $('tutorialSetting'); if (ts) ts.textContent = 'ON';
  var note = $('tutorialNote'); if (note) note.textContent = 'Tutorial will start at the next playable moment.';
  updateSettingsLabels();
  if (typeof closeSettings === 'function' && mode === 'settings') closeSettings();
  syncTutorial();
  if (typeof notify === 'function') notify('Tutorial restarted · prompts appear during play');
}

function toggleShake() {
  reducedShake = !reducedShake;
  storageSet('twoErasReducedShake', reducedShake ? '1' : '0');
  $('shakeSetting').textContent = reducedShake ? 'REDUCED' : 'STANDARD';
  if (typeof notify === 'function') notify('Camera shake · ' + (reducedShake ? 'reduced' : 'standard'));
}

function updateSettingsLabels() {
  var s = $('soundSetting'); if (s) s.textContent = (typeof soundEnabled !== 'undefined' && soundEnabled) ? 'ON' : 'OFF';
  var q = $('qualitySetting'); if (q) q.textContent = (typeof highQuality !== 'undefined' && highQuality) ? 'HIGH' : 'LOW';
  var sh = $('shakeSetting'); if (sh) sh.textContent = reducedShake ? 'REDUCED' : 'STANDARD';
  var tt = $('tutorialSetting'); if (tt) tt.textContent = tutorialEnabled ? 'ON' : 'OFF';
  var sens = $('sensitivity'); if (sens) { sens.value = sensitivity; }
  var sv = $('sensValue'); if (sv) sv.textContent = Number(sensitivity).toFixed(1) + '×';
  var tn = $('tutorialNote');
  if (tn) tn.textContent = tutorialEnabled ? (tutorialDone ? 'Tutorial complete. Use Replay tutorial to see the prompts again.' : 'Tutorial prompts appear during play until you use each control.') : 'Tutorial prompts are hidden.';
}

/* ---------- optional in-context tutorial ---------- */
var TUT_STEPS = [
  { type: 'move', title: 'Move', text: function () { return 'Hold <kbd>' + codeLabel(keymap.forward) + '</kbd><kbd>' + codeLabel(keymap.left) + '</kbd><kbd>' + codeLabel(keymap.back) + '</kbd><kbd>' + codeLabel(keymap.right) + '</kbd> to move the Avatar. Movement follows the camera.'; } },
  { type: 'turn', title: 'Turn and camera', text: function () { return 'Press <kbd>' + keyLabel('turnLeft') + '</kbd> or <kbd>' + keyLabel('turnRight') + '</kbd> to turn the Avatar and orbit the camera. Press <kbd>' + keyLabel('tiltUp') + '</kbd> / <kbd>' + keyLabel('tiltDown') + '</kbd> to tilt the view.'; } },
  { type: 'interact', title: 'Interact', text: function () { return 'Walk to a golden beacon or companion. When the prompt appears, press <kbd>' + keyLabel('interact') + '</kbd> to talk or use it.'; } },
  { type: 'element', title: 'Switch element', text: function () { return 'Press <kbd>1</kbd>–<kbd>4</kbd> to switch elements: Air, Water, Earth, Fire. Each trial seal shows the element it needs.'; } },
  { type: 'bend', title: 'Bend', text: function () { return 'Press left click or <kbd>' + keyLabel('bend') + '</kbd> to Bend. Bending auto-targets the nearest foe. Hold the button to keep bending.'; } },
  { type: 'dodge', title: 'Dodge', text: function () { return 'Press <kbd>' + keyLabel('dodge') + '</kbd> to Dodge. You cannot be hurt during the dodge. Roll out of red warning rings.'; } },
  { type: 'jump', title: 'Jump', text: function () { return 'Press <kbd>' + keyLabel('jump') + '</kbd> to Jump. Jumping over a red warning ring lets the blast pass under you.'; } }
];

function resetTutorialForChapter() {
  tutorialStart = null; tutorialTurnAcc = 0; tutorialMoveFlag = false; tutorialMastered = {}; tutorialStep = 0;
  tutorialActive = tutorialEnabled && !tutorialDone;
  syncTutorial();
}

function renderTutorial() {
  var el = $('tutorial');
  if (!el) return;
  var step = TUT_STEPS[tutorialStep];
  if (!step) return;
  $('tutorialTitle').textContent = 'First steps · ' + step.title;
  $('tutorialStep').innerHTML = step.text();
  $('tutorialCount').textContent = (tutorialStep + 1) + ' / ' + TUT_STEPS.length;
  $('tutorialDots').innerHTML = TUT_STEPS.map(function (s, i) {
    return '<i class="' + (i < tutorialStep || tutorialMastered[s.type] ? 'done' : i === tutorialStep ? 'current' : '') + '"></i>';
  }).join('');
  var touch = $('tutorialTouch');
  if (touch) touch.style.display = matchMedia('(pointer:coarse)').matches ? 'block' : 'none';
}

function syncTutorial() {
  var el = $('tutorial');
  if (!el) return;
  var show = tutorialActive && tutorialEnabled && mode === 'playing';
  el.style.display = show ? 'block' : 'none';
  if (show) renderTutorial();
}

function tutorialEvent(type) {
  if (!tutorialActive || !tutorialEnabled) return;
  tutorialMastered[type] = true;
  var advanced = false;
  while (tutorialStep < TUT_STEPS.length && tutorialMastered[TUT_STEPS[tutorialStep].type]) { tutorialStep++; advanced = true; }
  if (tutorialStep >= TUT_STEPS.length) { finishTutorial(false); return; }
  if (advanced) renderTutorial();
}

function finishTutorial(skipped) {
  tutorialActive = false; tutorialDone = true;
  storageSet('twoErasTutorialDone', '1');
  syncTutorial();
  var ts = $('tutorialSetting'); if (ts) ts.textContent = 'ON';
  var note = $('tutorialNote'); if (note) note.textContent = 'Tutorial complete. Use Replay tutorial to see the prompts again.';
  notify(skipped ? 'Tutorial skipped · replay it from Settings' : 'First steps complete · tutorial prompts hidden');
}

function skipTutorial() { finishTutorial(true); }

function tutorialMoved() {
  if (!tutorialActive) return;
  if (!tutorialStart) tutorialStart = player.position.clone();
  if (!tutorialMastered.move && player.position.distanceTo(tutorialStart) > 2.2) tutorialEvent('move');
}

function tutorialTurned(amount) {
  if (!tutorialActive) return;
  tutorialTurnAcc += amount;
  if (tutorialTurnAcc > .28) tutorialEvent('turn');
}

/* Keep gameplay UI in sync when screens change, and make the tutorial react to dialog. */
var baseShowScreenForTutorial = showScreen;
showScreen = function (name) {
  baseShowScreenForTutorial(name);
  if (name === 'settings') { updateSettingsLabels(); renderKeySettings(); }
  else if (rebindAction) {
    /* Leaving Settings while a binding is waiting cancels it, so the next key press is never captured by surprise. */
    rebindAction = null;
    var cancelNote = $('bindStatus'); if (cancelNote) cancelNote.textContent = 'Click a key button, then press the key you want to use. Esc cancels.';
  }
  if (name === 'playing') {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (typeof tutorialMoved === 'function' && player) tutorialStart = player.position.clone();
  }
  syncTutorial();
};

var baseCloseDialogForTutorial = closeDialog;
closeDialog = function () {
  baseCloseDialogForTutorial();
  syncTutorial();
};

/* ---------- one-time initialisation ---------- */
function initExperience() {
  loadControlSettings();
  var sens = $('sensitivity');
  if (sens) {
    sens.value = sensitivity;
    sens.addEventListener('input', function () {
      sensitivity = Math.min(2, Math.max(.3, parseFloat(sens.value) || 1));
      storageSet('twoErasSensitivity', String(sensitivity));
      var sv = $('sensValue'); if (sv) sv.textContent = sensitivity.toFixed(1) + '×';
    });
  }
  renderKeySettings();
  updateHelpText();
  updateSettingsLabels();
  syncTutorial();
}

initExperience();
