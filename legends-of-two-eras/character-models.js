/* Avatar: Legends of Two Eras — procedural character models.
   Builds distinct faces and bodies for every roster entry and returns the same
   rig shape the engine animates: { group, body, arms, legs, aura, cast }. */

function cmat(color, extra) {
  return new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: .88 }, extra || {}));
}

var BODY_SCALE = { child: .80, teen: .90, slim: .98, compact: .92, tall: 1.06, athletic: 1.02, stout: 1.00, huge: 1.16 };

function buildCharacter(id) {
  var d = CHARACTERS[id] || CHARACTERS.civilian;
  var L = d.look || {};
  var wide = d.build === 'huge' ? 1.14 : d.build === 'stout' ? 1.1 : d.build === 'slim' ? .9 : 1;
  var group = new THREE.Group();
  var body = new THREE.Group();
  group.add(body);

  var mSkin = cmat(d.skin), mHair = cmat(d.hair), mCloth = cmat(d.cloth),
      mCloth2 = cmat(d.cloth2), mTrim = cmat(d.trim), mDark = cmat(0x211d1a),
      mBoot = cmat(0x3a3029), mMetal = cmat(0x9aa3a0, { metalness: .55, roughness: .45 });

  function part(geo, m, x, y, z, parent) {
    var mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true; mesh.receiveShadow = true;
    (parent || body).add(mesh);
    return mesh;
  }
  function bx(w, h, dp, m, x, y, z, p) { return part(new THREE.BoxGeometry(w, h, dp), m, x, y, z, p); }
  function cy(rt, rb, h, m, x, y, z, p, seg) { return part(new THREE.CylinderGeometry(rt, rb, h, seg || 10), m, x, y, z, p); }
  function sp(r, m, x, y, z, p) { return part(new THREE.SphereGeometry(r, 14, 11), m, x, y, z, p); }

  /* ---- hips, legs ---- */
  cy(.30 * wide, .32 * wide, .26, mCloth2, 0, .96, 0);
  var legs = [];
  for (var s = -1; s <= 1; s += 2) {
    var leg = new THREE.Group();
    leg.position.set(s * .17 * wide, .93, 0);
    body.add(leg);
    cy(.135, .125, .48, mCloth2, 0, -.22, 0, leg, 8);
    cy(.115, .10, .40, L.shaved ? mSkin : mCloth2, 0, -.58, 0, leg, 8);
    bx(.22, .16, .34, mBoot, 0, -.79, .06, leg);
    legs.push(leg);
  }

  /* ---- torso ---- */
  cy(.33 * wide, .38 * wide, .72, mCloth, 0, 1.36, 0);
  bx(.62 * wide, .10, .40 * wide, mTrim, 0, 1.02, 0);
  if (L.fireArmor) {
    cy(.37 * wide, .36 * wide, .34, mCloth2, 0, 1.52, 0);
    for (var f = -1; f <= 1; f += 2) bx(.20, .30, .26, mCloth2, f * .36 * wide, 1.13, 0);
    bx(.72 * wide, .07, .34, mTrim, 0, 1.66, 0);
    sp(.13, mTrim, 0, 1.28, .30);
  }
  if (L.armor) bx(.66 * wide, .40, .30, mMetal, 0, 1.44, .03);
  if (L.uniform) { bx(.10, .62, .30, mCloth2, .16, 1.36, .16); bx(.10, .62, .30, mCloth2, -.16, 1.36, .16); }
  if (L.earthWear) { cy(.30 * wide, .34 * wide, .70, mCloth, 0, 1.36, 0); }
  if (L.waterTribe) { cy(.40 * wide, .36 * wide, .16, mTrim, 0, 1.68, 0); cy(.37 * wide, .35 * wide, .30, mCloth, 0, .88, 0); }
  if (L.airRobe) { cy(.40 * wide, .52 * wide, .74, mCloth2, 0, .82, 0); bx(.66 * wide, .08, .30, mTrim, 0, 1.12, .16); }
  if (L.robe) cy(.40 * wide, .50 * wide, .70, mCloth2, 0, .80, 0);
  if (L.coat) { cy(.36 * wide, .44 * wide, .84, mCloth, 0, 1.30, 0); bx(.14, .50, .10, mTrim, 0, 1.46, .24); }
  if (L.cape) {
    var cape = bx(.62 * wide, .95, .06, mCloth2, 0, 1.24, -.26);
    cape.rotation.x = -.08;
  }
  if (L.scarf) { cy(.24, .26, .16, cmat(0xb23a30), 0, 1.72, .02); bx(.20, .16, .30, cmat(0xb23a30), 0, 1.66, -.10); }
  if (L.metalBand) { cy(.36 * wide, .36 * wide, .09, mMetal, 0, 1.20, 0); bx(.10, .12, .06, mMetal, 0, 1.20, .31); }
  if (L.tattoos) { bx(.09, .09, .02, cmat(0x8a3a2a), -.16, 1.50, .30); bx(.09, .09, .02, cmat(0x8a3a2a), .16, 1.50, .30); }

  /* ---- shoulders + arms ---- */
  var arms = [];
  for (var a = -1; a <= 1; a += 2) {
    sp(.15, L.earthWear ? mSkin : (L.armor ? mMetal : mCloth), a * .39 * wide, 1.60, 0);
    var arm = new THREE.Group();
    arm.position.set(a * .41 * wide, 1.60, 0);
    arm.rotation.z = a * .06;
    body.add(arm);
    cy(.11, .10, .40, L.earthWear || L.airRobe ? mSkin : mCloth, 0, -.20, 0, arm, 8);
    cy(.095, .085, .34, L.shaved ? mSkin : mSkin, 0, -.55, 0, arm, 8);
    sp(.105, mSkin, 0, -.74, 0, arm);
    arms.push(arm);
  }

  /* ---- neck + head ---- */
  cy(.115, .13, .14, mSkin, 0, 1.80, 0);
  var head = new THREE.Group();
  head.position.set(0, 2.0, 0);
  head.scale.setScalar(.9);
  body.add(head);
  var skull = sp(.29, mSkin, 0, 0, 0, head);
  skull.scale.set(1, 1.02, .94);
  for (var e = -1; e <= 1; e += 2) sp(.06, mSkin, e * .295, 0, -.01, head);

  if (!L.mask) {
    /* eyes */
    for (var eye = -1; eye <= 1; eye += 2) {
      var white = sp(.060, cmat(0xf6f3ea), eye * .112, .03, .248, head);
      white.scale.set(1, .70, .32);
      if (!L.blind) {
        var iris = sp(.026, cmat(d.eye), eye * .112, .028, .266, head);
        iris.scale.set(1, 1, .35);
        sp(.012, cmat(0x1a1714), eye * .112, .028, .278, head).scale.set(1, 1, .3);
      }
      bx(.105, .022, .02, cmat(d.hair), eye * .115, .115, .285, head).rotation.z = eye * .12;
    }
    sp(.035, mSkin, 0, -.02, .30, head);
    bx(.10, .018, .02, cmat(0x8a5a4a), 0, -.115, .29, head);
  }

  if (L.mask) {
    var maskPlate = sp(.315, cmat(0xf2efe6), 0, -.03, .21, head);
    maskPlate.scale.set(.90, 1.04, .68);
    bx(.255, .05, .03, cmat(0x8d2f36), 0, -.01, .392, head);
    bx(.05, .28, .03, cmat(0x8d2f36), 0, -.01, .378, head);
    var mkDot = bx(.105, .105, .03, cmat(0x8d2f36), 0, .13, .382, head);
    mkDot.rotation.z = Math.PI / 4;
  }

  /* ---- facial marks ---- */
  if (L.arrow) {
    var mark = cmat(0x86d8ea, { emissive: 0x2b6f7d, emissiveIntensity: .25 });
    var tip = part(new THREE.ConeGeometry(.105, .24, 3), mark, 0, .10, .247, head);
    tip.scale.z = .18;
    tip.rotation.x = .12;
    bx(.045, .30, .03, mark, 0, -.01, -.23, head).rotation.x = .62;
    bx(.07, .10, .02, mark, -.10, -.70, .02, arms[0]);
    bx(.07, .10, .02, mark, .10, -.70, .02, arms[1]);
  }
  if (L.scar) {
    var scar = sp(.125, cmat(0xc98d76), -.105, .05, .225, head);
    scar.scale.set(.85, 1.3, .22);
    var scarEdge = sp(.11, cmat(0xb06a58), -.115, .04, .238, head);
    scarEdge.scale.set(.55, 1.15, .12);
  }
  if (L.scarCheek) bx(.06, .10, .02, cmat(0xc98a76), .19, -.06, .255, head);
  if (L.thirdEye) {
    var third = bx(.075, .075, .02, cmat(0x8d2f2f), 0, .13, .285, head);
    third.rotation.z = Math.PI / 4;
  }
  if (L.facepaint) {
    var paint = sp(.305, cmat(0xf2f0e6), 0, .01, .02, head);
    paint.scale.set(1, 1.0, .55);
    bx(.07, .16, .02, cmat(0xb23b32), -.13, .02, .30, head);
    bx(.07, .16, .02, cmat(0xb23b32), .13, .02, .30, head);
  }

  /* ---- hair ---- */
  function cap(m, y, sy) {
    var c = sp(.305, m, 0, (y || .04), -.02, head);
    c.scale.set(1.02, (sy || .95), 1.0);
    return c;
  }
      if (L.hood) {
    var hood = sp(.345, mCloth2, 0, .05, -.13, head);
    hood.scale.set(1.08, 1.12, .96);
    var rim = cy(.30, .33, .10, mDark, 0, -.14, .02, head);
    rim.rotation.x = Math.PI / 2;
  } else if (L.helmet) {
    var helm = sp(.33, mDark, 0, .04, 0, head);
    helm.scale.set(1.04, 1.0, 1.02);
    bx(.62, .07, .22, mTrim, 0, .02, .20, head);
    cy(.05, .05, .18, mTrim, 0, .30, -.02, head);
  } else if (L.hat) {
    cap(mHair, .05, .98);
    cy(.30, .34, .10, mCloth2, 0, .20, -.01, head);
    cy(.20, .24, .34, mCloth2, 0, .40, -.01, head);
    bx(.44, .06, .44, mTrim, 0, .24, 0, head);
  } else if (L.crown) {
    cap(mHair, .05, 1.0);
    var long = bx(.30, .70, .16, mHair, 0, -.28, -.24, head);
    long.rotation.x = .06;
    for (var cr = -1; cr <= 1; cr++) {
      var spike = part(new THREE.ConeGeometry(.05, .18, 4), mMetal, cr * .12, .33, .04, head);
      spike.rotation.z = cr * .12;
    }
    cy(.31, .31, .06, mTrim, 0, .28, 0, head);
  } else if (L.mask) {
    cap(mHair, .04, 1.0);
  } else if (L.wildHair) {
    cap(cmat(0xdedede), .06, 1.0);
    for (var wh = 0; wh < 3; wh++) {
      var puff = sp(.17, cmat(0xdedede), (wh - 1) * .19, .30, -.06, head);
      puff.scale.set(1, .8, 1);
    }
  } else if (L.topknot) {
    cap(mHair, .05, 1.0);
    cy(.30, .30, .05, mHair, 0, .26, 0, head);
    cy(.055, .085, .30, mHair, 0, .44, -.02, head);
    var knot = sp(.10, mHair, 0, .60, -.04, head);
    knot.scale.set(1, 1.3, 1);
  } else if (L.wolfTail) {
    cap(mHair, .04, .92);
    cy(.045, .075, .30, mHair, 0, .10, -.31, head).rotation.x = -.5;
  } else if (L.loopies) {
    cap(mHair, .05, 1.0);
    for (var lp = -1; lp <= 1; lp += 2) {
      var loop = cy(.028, .028, .30, mHair, lp * .30, -.08, -.02, head, 6);
      loop.rotation.z = lp * .25;
      sp(.06, mHair, lp * .30, -.22, -.02, head);
    }
    var bun = sp(.14, mHair, 0, -.02, -.30, head); bun.scale.set(1, 1, .8);
  } else if (L.ponytail) {
    cap(mHair, .05, 1.0);
    var pt = cy(.07, .10, .46, mHair, 0, -.10, -.33, head);
    pt.rotation.x = -.35;
    sp(.09, cmat(0x8f6a4a), 0, .12, -.30, head);
  } else if (L.bun) {
    cap(mHair, .05, 1.0);
    sp(.15, mHair, 0, .18, -.24, head).scale.set(1, .9, .9);
    if (L.fringe) { bx(.46, .10, .12, mHair, 0, .18, .22, head); bx(.16, .16, .10, mHair, 0, .12, .26, head); }
  } else if (L.longHair) {
    cap(mHair, .05, 1.02);
    var lh = bx(.44, .74, .14, mHair, 0, -.30, -.20, head);
    lh.rotation.x = .05;
    bx(.14, .30, .10, mHair, -.28, -.06, .06, head);
    bx(.14, .30, .10, mHair, .28, -.06, .06, head);
  } else if (L.bob) {
    cap(mHair, .05, 1.0);
    bx(.12, .34, .30, mHair, -.28, -.10, -.02, head);
    bx(.12, .34, .30, mHair, .28, -.10, -.02, head);
    bx(.44, .12, .16, mHair, 0, -.20, .14, head);
  } else if (L.shaved) {
    var dome = sp(.30, mSkin, 0, .03, -.01, head);
    dome.scale.set(1, 1.0, .96);
    bx(.44, .04, .10, cmat(0x5a4a3a), 0, .18, .22, head);
  } else if (L.arrow && !L.shortHair) {
    var baldHead = sp(.295, mSkin, 0, .02, -.01, head);
    baldHead.scale.set(1, 1.0, .97);
  } else {
    cap(mHair, .05, 1.0);
  }

  /* ---- facial hair ---- */
  if (L.beard) {
    var bd = sp(.20, cmat(0xd8d4cc), 0, -.20, .10, head);
    bd.scale.set(1, .85, .7);
  }
  if (L.goatee) {
    var gt = part(new THREE.ConeGeometry(.07, .17, 6), mHair, 0, -.235, .24, head);
    gt.rotation.x = Math.PI;
    bx(.16, .03, .02, mHair, 0, -.125, .285, head);
  }
  if (L.mustache) bx(.20, .045, .05, mHair, 0, -.075, .28, head);
  if (L.glasses) {
    for (var gl = -1; gl <= 1; gl += 2) {
      var lens = part(new THREE.TorusGeometry(.062, .012, 6, 14), mDark, gl * .115, .03, .30, head);
    }
    bx(.10, .012, .012, mDark, 0, .03, .30, head);
  }

  /* ---- held items ---- */
  if (L.staff) {
    var staff = cy(.026, .026, 1.25, cmat(0x8d6a3a), .06, -.52, .10, arms[1]);
    staff.rotation.x = .22; staff.rotation.z = -.12;
  }
  if (L.swords) {
    bx(.05, .62, .02, cmat(0xc9d2d4), .10, -.55, .06, arms[1]).rotation.x = .12;
  }
  if (L.weapon) {
    bx(.07, .30, .04, cmat(0x9a6a3a), 0, -.62, .10, arms[0]).rotation.z = .5;
  }
  if (L.tea) cy(.06, .05, .09, cmat(0xd9d4c4), 0, -.72, .10, arms[0]);

  /* ---- aura ring used by the engine during the Avatar State ---- */
  var aura = new THREE.Mesh(new THREE.TorusGeometry(.85, .035, 6, 40), new THREE.MeshBasicMaterial({ color: 0xd4fcff, transparent: true, opacity: .85 }));
  aura.rotation.x = -Math.PI / 2;
  aura.position.y = .06;
  aura.visible = false;
  group.add(aura);

  var shadow = new THREE.Mesh(new THREE.CircleGeometry(.55, 20), new THREE.MeshBasicMaterial({ color: 0x0b1d24, transparent: true, opacity: .22, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = .02;
  group.add(shadow);

  if (L.darkAura) {
    var dark = sp(.55, cmat(0x6a3a7a, { transparent: true, opacity: .18 }), 0, 1.3, 0, body);
    dark.scale.set(1.2, 1.5, 1.2);
  }

  group.scale.setScalar(BODY_SCALE[d.build] || 1);
  group.userData.charId = id;
  return { group: group, body: body, arms: arms, legs: legs, aura: aura, cast: 0, id: id };
}

/* The engine builds every NPC through this function. */
function createPerson(kind) {
  var id = kind;
  if (!CHARACTERS[id]) {
    if (kind === 'enemy') id = currentMookId();
    else if (kind === 'boss') id = currentBossId();
    else if (kind === 'villager') id = 'civilian';
    else id = 'civilian';
  }
  return buildCharacter(id);
}

function currentBossId() {
  try { return BOSS_BY_CHAPTER[chapter().title] || 'fire_soldier'; } catch (e) { return 'fire_soldier'; }
}

function currentMookId() {
  try {
    if (avatar === 'aang') return 'fire_soldier';
    if (bookIndex === 0 || bookIndex === 1) return 'equalist';
    if (bookIndex === 2) return 'red_lotus';
    return 'earth_empire';
  } catch (e) { return 'fire_soldier'; }
}
