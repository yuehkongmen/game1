// 發福莉蓮 (Chubby Frieren parody): plump elf mage with exactly three skills
//   發福魔彈   magic bolts (hold to keep firing, they curve a little toward the aimed boss part)
//   飛行       flight instead of ODM gear (player.js: Space rises, look + move steers, Shift boosts)
//   佐爾特拉胖 a channelled Zoltraak-style beam that pierces every boss part on its line (10 s recharge)
// Look: plump white-and-gold mage coat with a round belly, silver-white twintails, pointed elf ears,
// rosy chubby cheeks, and a red-orb golden staff. Procedural, toon-shaded.
import * as THREE from 'three';
import { sound } from './audio.js';
import { createAnimeMaterial, addAnimeOutline } from './animeShader.js';

export const MAGE_WEAPONS = [
  {
    id: 10,
    type: 'bolt',
    key: '1',
    name: '發福魔彈',
    short: '追蹤魔彈',
    desc: '按住連發的魔力彈，會稍微轉向瞄準的部位；打中後頸一樣爆擊',
    cooldown: 0.17,
    maxAmmo: Infinity,
    reloadTime: 0,
    color: '#ffe38f',
    auto: true,
  },
  {
    id: 11,
    type: 'beam',
    key: '2',
    name: '佐爾特拉胖',
    short: '貫穿胖光束',
    desc: '詠唱 0.8 秒後放出「一般攻擊魔法（加量版）」，貫穿線上每一個部位；10 秒充能一次',
    cooldown: 0.85,
    maxAmmo: 1,
    reloadTime: 10,
    color: '#9ff4ff',
  },
];

const CYAN = 0x9ff4ff;
const GOLD = 0xffe08a;
const CRIMSON = 0xff3b52;

// ---------------------------------------------------------------- textures
function frierenCapeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const g = c.getContext('2d');
  // Warm white mage capelet with crisp gold trim & subtle diamond motif
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, '#faf7f0');
  grd.addColorStop(1, '#ebe4d6');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 256);
  // Vertical gold borders
  g.fillStyle = '#ddb44a';
  g.fillRect(0, 0, 8, 256);
  g.fillRect(120, 0, 8, 256);
  // Bottom double gold trim
  g.fillStyle = '#ddb44a';
  g.fillRect(0, 232, 128, 12);
  g.fillStyle = '#b98926';
  g.fillRect(0, 244, 128, 4);
  g.fillStyle = '#ddb44a';
  g.fillRect(0, 222, 128, 4);
  // Small gold emblem diamonds along the hem
  g.fillStyle = '#c89b32';
  for (let x = 20; x <= 108; x += 22) {
    g.beginPath();
    g.moveTo(x, 204);
    g.lineTo(x + 6, 211);
    g.lineTo(x, 218);
    g.lineTo(x - 6, 211);
    g.closePath();
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function stripedInnerTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#f2efe6';
  g.fillRect(0, 0, 64, 128);
  g.fillStyle = '#252936';
  for (let y = 0; y < 128; y += 16) {
    g.fillRect(0, y, 64, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

// white rune circle on transparent: tinted by the material colour
let circleTexCache = null;
export function magicCircleTexture() {
  if (circleTexCache) return circleTexCache;
  const n = 256;
  const c = document.createElement('canvas');
  c.width = n;
  c.height = n;
  const g = c.getContext('2d');
  g.translate(n / 2, n / 2);
  g.strokeStyle = '#fff';
  g.fillStyle = '#fff';
  const ring = (r, w) => {
    g.lineWidth = w;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.stroke();
  };
  ring(120, 4);
  ring(108, 2);
  ring(64, 2.5);
  // tick marks between the outer rings
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r0 = i % 4 === 0 ? 108 : 112;
    g.lineWidth = i % 4 === 0 ? 3 : 1.5;
    g.beginPath();
    g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    g.lineTo(Math.cos(a) * 120, Math.sin(a) * 120);
    g.stroke();
  }
  // eight-point star
  g.lineWidth = 2.5;
  g.beginPath();
  for (let i = 0; i <= 8; i++) {
    const a = (i * 3 * Math.PI * 2) / 8 - Math.PI / 2;
    const x = Math.cos(a) * 104;
    const y = Math.sin(a) * 104;
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.stroke();
  // small orbs on the inner ring
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.beginPath();
    g.arc(Math.cos(a) * 64, Math.sin(a) * 64, 6, 0, Math.PI * 2);
    g.fill();
  }
  circleTexCache = new THREE.CanvasTexture(c);
  return circleTexCache;
}

// ---------------------------------------------------------------- model
// Local frame matches the other heroes: origin = physics-sphere centre, feet at y ≈ -0.82, facing -z.
export function createMageMesh(glowTex) {
  const group = new THREE.Group();
  const toon = (color, extra = {}) =>
    createAnimeMaterial({ color, shadowTint: 0x6c6e85, rimColor: 0xfff3d0, coolRimColor: 0xb8f4ff, rimStrength: 0.65, ...extra });

  const coatMat = toon(0xf6f3ea, { side: THREE.DoubleSide, shadowTint: 0x8b8ea6 });
  const goldMat = toon(0xe6be54, { rimColor: 0xfff8d6, shadowTint: 0x8a641d });
  const stripeMat = createAnimeMaterial({
    map: stripedInnerTexture(),
    shadowTint: 0x454a60,
    rimColor: 0xfff3d0,
    rimStrength: 0.45,
  });
  const tightsMat = toon(0x232634, { shadowTint: 0x0e1018 });
  const bootMat = toon(0x523428, { shadowTint: 0x261510, rimColor: 0xffd2a0 });
  const skinMat = createAnimeMaterial({ color: 0xfae0cc, shadowTint: 0xb5868e, skinSoftness: true });
  const blushMat = createAnimeMaterial({ color: 0xf7a2a8, shadowTint: 0xc26e78, skinSoftness: true });
  const hairMat = createAnimeMaterial({
    color: 0xe2e6f0,
    shadowTint: 0x8d95b0,
    rimColor: 0xffffff,
    coolRimColor: 0xc8efff,
    rimStrength: 0.85,
    hairSheen: true,
  });
  const redShaftMat = toon(0x8c2424, { shadowTint: 0x3b0d10, rimColor: 0xff9a8a });
  const rubyMat = new THREE.MeshBasicMaterial({ color: CRIMSON, toneMapped: false });
  const emeraldMat = new THREE.MeshBasicMaterial({ color: 0x4bbf86 });
  const earringMat = toon(0xe64553, { rimColor: 0xffe2a8, shadowTint: 0x7a1c26 });

  const add = (mesh, outline = 0.012) => {
    mesh.castShadow = true;
    if (outline) addAnimeOutline(mesh, outline, 0x1a1624);
    group.add(mesh);
    return mesh;
  };

  // Plump white coat with a very round, well-fed belly ("發福莉蓮" silhouette!)
  const robePts = [
    [0.52, -0.78],
    [0.50, -0.52],
    [0.47, -0.22],
    [0.46, 0.06], // round belly bulge!
    [0.43, 0.28],
    [0.37, 0.50],
    [0.33, 0.64],
    [0.24, 0.74],
    [0.14, 0.80],
    [0.10, 0.86],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const robe = new THREE.Mesh(new THREE.LatheGeometry(robePts, 28), coatMat);
  robe.scale.set(1.02, 1, 1.12); // extra tummy depth front-to-back
  add(robe);

  // Extra round tummy cushion peeking out in front under the strained belt
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 16), coatMat);
  belly.position.set(0, 0.06, -0.17);
  belly.scale.set(1.12, 0.92, 0.88);
  add(belly, 0.01);

  // Striped inner shirt peeking at the front opening
  const panel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.92, 18, 1, true, Math.PI * 0.84, Math.PI * 0.32), stripeMat);
  panel.position.set(0, -0.28, -0.06);
  panel.scale.set(1.06, 1, 1.14);
  add(panel, 0);

  // Gold hem trim & strained golden waist belt
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.515, 0.025, 6, 40), goldMat);
  hem.rotation.x = Math.PI / 2;
  hem.scale.set(1.02, 1.12, 1);
  hem.position.y = -0.76;
  add(hem, 0);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.455, 0.028, 8, 32), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.03, 1.16, 1);
  belt.position.set(0, 0.06, -0.03);
  add(belt, 0);

  // Cute round gold belt buckle
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.04), goldMat);
  buckle.position.set(0, 0.06, -0.54);
  add(buckle, 0);

  // White scarf / high collar wrapped snugly around a chubby neck
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.065, 10, 24), coatMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.81, -0.01);
  add(collar, 0.008);
  const clasp = new THREE.Mesh(new THREE.OctahedronGeometry(0.042), rubyMat);
  clasp.position.set(0, 0.78, -0.21);
  group.add(clasp);

  // Stubby little boots peeking beneath the wide coat
  for (const sx of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.24, 10), tightsMat);
    leg.position.set(sx * 0.16, -0.74, 0);
    group.add(leg);
    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), bootMat);
    boot.scale.set(1.0, 0.72, 1.35);
    boot.position.set(sx * 0.16, -0.84, -0.03);
    add(boot, 0.006);
  }

  // Chubby round head, rosy cheeks, double-chin & calm Frieren green eyes
  const head = add(new THREE.Mesh(new THREE.SphereGeometry(0.185, 24, 18), skinMat), 0.01);
  head.position.set(0, 1.01, -0.01);
  head.scale.set(1.16, 1.02, 1.08);

  // Plump cheeks & subtle double chin
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), skinMat);
    cheek.position.set(sx * 0.125, 0.955, -0.115);
    cheek.scale.set(1.1, 0.95, 0.85);
    group.add(cheek);

    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), blushMat);
    blush.position.set(sx * 0.105, 0.965, -0.168);
    blush.scale.set(1.15, 0.7, 0.4);
    group.add(blush);
  }
  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), skinMat);
  chin.position.set(0, 0.875, -0.10);
  chin.scale.set(1.3, 0.65, 0.9);
  group.add(chin);

  // Iconic long pointed elf ears + red drop earrings!
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.22, 7), skinMat);
    ear.position.set(sx * 0.27, 1.01, -0.01);
    ear.rotation.z = -sx * (Math.PI / 2 - 0.12);
    ear.rotation.y = sx * 0.15;
    add(ear, 0.008);

    const earring = new THREE.Mesh(new THREE.OctahedronGeometry(0.024), earringMat);
    earring.position.set(sx * 0.215, 0.94, -0.02);
    group.add(earring);
  }

  // Silver-white hair cap, center-parted bangs, and iconic twin tails!
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.205, 24, 16, 0, Math.PI * 2, 0, 1.98), hairMat);
  hairCap.position.set(0, 1.035, 0.015);
  hairCap.scale.set(1.16, 1.04, 1.08);
  hairCap.rotation.x = 0.60; // open toward the face
  add(hairCap, 0.01);

  const backHair = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.16, 6, 14), hairMat);
  backHair.position.set(0, 0.92, 0.10);
  backHair.scale.set(1.18, 1, 0.68);
  add(backHair, 0.01);

  // Center-parted silver bangs
  for (let i = -2; i <= 2; i++) {
    if (i === 0) continue;
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.16, 5), hairMat);
    bang.position.set(i * 0.068, 1.08 - Math.abs(i) * 0.018, -0.155 + Math.abs(i) * 0.02);
    bang.rotation.set(-0.32, 0, i * 0.26 + Math.PI);
    add(bang, 0);
  }

  // Fluffy high twin tails!
  for (const sx of [-1, 1]) {
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.016, 6, 16), goldMat);
    tie.position.set(sx * 0.22, 1.08, 0.07);
    tie.rotation.y = sx * 0.6;
    group.add(tie);

    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.42, 8, 14), hairMat);
    tail.position.set(sx * 0.30, 0.86, 0.12);
    tail.rotation.z = sx * 0.24;
    tail.rotation.x = 0.16;
    add(tail, 0.01);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.078, 0.20, 8), hairMat);
    tip.position.set(sx * 0.36, 0.56, 0.16);
    tip.rotation.z = Math.PI + sx * 0.22;
    tip.rotation.x = 0.16;
    add(tip, 0.008);
  }

  // Calm Frieren emerald-green eyes + deadpan little mouth
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), emeraldMat);
    eye.position.set(sx * 0.068, 1.01, -0.188);
    eye.scale.set(1.15, 1.25, 0.55);
    group.add(eye);
  }

  // Chubby bell-sleeved arms positioned outside the wider torso
  const arm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.36, 0.64, -0.02);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 0.48, 14, 1, true), coatMat);
    sleeve.position.y = -0.24;
    sleeve.castShadow = true;
    addAnimeOutline(sleeve, 0.01, 0x1a1624);
    pivot.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.016, 6, 24), goldMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.475;
    pivot.add(cuff);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), skinMat);
    hand.position.y = -0.51;
    pivot.add(hand);
    group.add(pivot);
    return { pivot, hand };
  };
  const armL = arm(-1);
  armL.pivot.rotation.set(-0.12, 0, -0.26);
  const armR = arm(1);
  armR.pivot.rotation.set(-0.62, 0, 0.16);

  // Iconic red-and-gold Frieren staff with glowing crimson orb
  const staff = new THREE.Group();
  staff.position.copy(armR.hand.position);
  staff.rotation.x = 0.52;
  armR.pivot.add(staff);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, 1.76, 8), redShaftMat);
  shaft.position.y = -0.16;
  shaft.castShadow = true;
  addAnimeOutline(shaft, 0.008, 0x1a1624);
  staff.add(shaft);
  const head2 = new THREE.Group();
  head2.position.y = 0.78;
  staff.add(head2);
  // Gold crescent / open ring frame
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.018, 8, 32, Math.PI * 1.65), goldMat);
  ring.position.y = 0.11;
  ring.rotation.z = Math.PI * 0.68;
  head2.add(ring);
  const prong = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.13, 6), goldMat);
  prong.position.y = -0.02;
  prong.rotation.z = Math.PI;
  head2.add(prong);
  const crystal = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 14), rubyMat);
  crystal.position.y = 0.11;
  head2.add(crystal);
  let halo = null;
  if (glowTex) {
    halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, color: CRIMSON, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    halo.scale.setScalar(0.58);
    crystal.add(halo);
  }

  // White & gold capelet: hangs from the shoulders, fluttered by player.js
  const capeGeo = new THREE.PlaneGeometry(0.95, 1.15, 6, 10);
  capeGeo.translate(0, -0.575, 0);
  const cp = capeGeo.attributes.position;
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i);
    cp.setZ(i, Math.cos((x / 0.475) * (Math.PI / 2)) * -0.08);
  }
  capeGeo.computeVertexNormals();
  const capeMat = createAnimeMaterial({
    map: frierenCapeTexture(),
    shadowTint: 0x8b8ea6,
    rimColor: 0xfff3d0,
    coolRimColor: 0xc8f4ff,
    rimStrength: 0.55,
    side: THREE.DoubleSide,
  });
  const cape = new THREE.Mesh(capeGeo, capeMat);
  cape.position.set(0, 0.78, 0.30);
  cape.castShadow = true;
  group.add(cape);

  // Magic circle under the feet while flying
  const aura = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 1.75),
    new THREE.MeshBasicMaterial({
      map: magicCircleTexture(),
      color: GOLD,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    })
  );
  aura.rotation.x = -Math.PI / 2;
  aura.position.y = -0.92;
  group.add(aura);

  return { group, cape, capeBase: Float32Array.from(capeGeo.attributes.position.array), crystal, halo, staff, armR, armL, aura };
}

// ---------------------------------------------------------------- skills
export class MageArsenal {
  constructor({ scene, gameWorld, boss, vfx, onDamagePopup, onCameraShake, onImpact }) {
    this.scene = scene;
    this.gameWorld = gameWorld;
    this.boss = boss;
    this.vfx = vfx;
    this.onDamagePopup = onDamagePopup;
    this.onCameraShake = onCameraShake;
    this.onImpact = onImpact;
    this.bolts = [];
    this.beams = [];
    this.channel = null;
    this.raycaster = new THREE.Raycaster();
    this.boltCore = new THREE.SpriteMaterial({ map: vfx.glowTex, color: 0xfffdf2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    this.boltHalo = new THREE.SpriteMaterial({ map: vfx.glowTex, color: GOLD, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
    this.beamGeo = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
    this.beamGeo.translate(0, 0.5, 0); // base at the origin, grows along +y
    this.circleGeo = new THREE.PlaneGeometry(1, 1);
    this._v = new THREE.Vector3();
    this._tp = new THREE.Vector3();
    this._prev = new THREE.Vector3();
    this._seg = new THREE.Vector3();
    this._dir = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);
  }

  _tipOf(player) {
    return player.getStaffTip ? player.getStaffTip() : player.getPosition().add(new THREE.Vector3(0.3, 0.9, -0.3));
  }

  // toward the boss part under the crosshair (phones: assisted onto parts nearby), otherwise along the
  // crosshair ray as seen from the staff
  _aim(player, camera, from) {
    const aim = player.checkAimTarget(camera);
    const dir = new THREE.Vector3();
    if (aim.inRange && aim.isBoss && aim.distance > 2.5) {
      dir.copy(aim.point).sub(from).normalize();
    } else {
      camera.getWorldDirection(dir);
      dir.multiplyScalar(150).add(camera.position).sub(from).normalize();
    }
    return { dir, aim };
  }

  _sfx(f0, f1, dur, vol) {
    if (sound.ctx && !sound.muted) sound._tone('sine', f0, f1, dur, vol);
  }

  fireBolt(player, camera) {
    const from = this._tipOf(player);
    const { dir, aim } = this._aim(player, camera, from);
    const core = new THREE.Sprite(this.boltCore);
    core.scale.setScalar(0.42);
    const halo = new THREE.Sprite(this.boltHalo);
    halo.scale.setScalar(1.15);
    core.position.copy(from);
    halo.position.copy(from);
    this.scene.add(core, halo);
    this.bolts.push({
      pos: from.clone(),
      vel: dir.multiplyScalar(70),
      life: 2.2,
      target: aim.inRange && aim.isBoss ? aim.object : null,
      core,
      halo,
      trail: 0,
    });
    this.vfx._spawnSprite(from, GOLD, 0.8, new THREE.Vector3(), 0.12, 0, 2.5);
    this._sfx(1900, 820, 0.09, 0.05);
    player.castKick = 0.12;
  }

  startBeam(player, camera) {
    if (this.channel) return;
    const circle = new THREE.Mesh(
      this.circleGeo,
      new THREE.MeshBasicMaterial({
        map: magicCircleTexture(),
        color: CYAN,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      })
    );
    circle.renderOrder = 6;
    this.scene.add(circle);
    this.channel = { t: 0, dur: 0.8, player, camera, circle, tick: 0 };
    sound.playChargeTick(0.3);
    this._sfx(220, 660, 0.8, 0.06);
  }

  get channeling() {
    return !!this.channel;
  }

  _fireBeam(player, camera) {
    const from = this._tipOf(player);
    const { dir } = this._aim(player, camera, from);
    const RANGE = 210;
    this.raycaster.set(from, dir);
    this.raycaster.far = RANGE;
    // it pierces everything: every boss part on the line takes a hit (first one full, the rest less)
    const hits = this.raycaster.intersectObjects(this.boss.hitMeshes, false);
    let end = null;
    const struck = new Set();
    let crit = false;
    for (const h of hits) {
      const part = h.object.userData.bossPart || 'body';
      if (struck.has(part)) continue;
      const res = this.boss.takeDamage(struck.size === 0 ? 820 : 360, part, h.point.clone(), 2.0);
      struck.add(part);
      if (res.finalDamage > 0 || res.label) this.onDamagePopup(h.point.clone(), res.finalDamage, res.isCrit, res.label || '佐爾特拉胖!');
      crit = crit || res.isCrit;
      this.vfx.spawnHitBurst(h.point, CYAN, 18);
      end = h.point.clone().addScaledVector(dir, 3);
    }
    if (!end) {
      // missed the boss: the blast lands on whatever the line meets (past the first few metres)
      const world = this.raycaster.intersectObjects(this.gameWorld.grappleTargets, false).find((h) => h.distance > 6);
      end = world ? world.point.clone() : from.clone().addScaledVector(dir, RANGE);
    }

    const length = from.distanceTo(end);
    const q = new THREE.Quaternion().setFromUnitVectors(this._up, dir);
    const mk = (color, opacity, radius) => {
      const m = new THREE.Mesh(
        this.beamGeo,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          toneMapped: false,
        })
      );
      m.position.copy(from);
      m.quaternion.copy(q);
      m.scale.set(radius, length, radius);
      m.renderOrder = 6;
      this.scene.add(m);
      return m;
    };
    this.beams.push({ parts: [mk(0xffffff, 0.95, 0.24), mk(CYAN, 0.58, 0.56), mk(GOLD, 0.34, 1.08)], radii: [0.24, 0.56, 1.08], t: 0, life: 0.6 });

    // impact, sparks along the line, recoil
    this.vfx.spawnExplosion(end, CYAN, 1.2);
    this.vfx.spawnShockwave(end, GOLD, 14);
    this.vfx.spawnFlashLight(end, 0xa8dcff, 90, 55, 0.45);
    this.vfx.spawnFlashLight(from, GOLD, 50, 20, 0.3);
    this.gameWorld.applyExplosionImpulse(end, 9, 30);
    for (let k = 0; k < 14; k++) {
      const p = from.clone().lerp(end, Math.random());
      const v = new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 6);
      this.vfx._spawnSprite(p, Math.random() < 0.5 ? CYAN : GOLD, 0.9, v, 0.6, -2, 1.2);
    }
    player.body.velocity.x -= dir.x * 7;
    player.body.velocity.z -= dir.z * 7;
    player.castKick = 0.35;
    this.onCameraShake(crit ? 0.75 : 0.5);
    if (this.onImpact) this.onImpact(crit ? 1.0 : 0.7);
    sound.playThunder(1.1);
    sound.playFireCast(0.7);
  }

  _bossPartNear(pos, slack) {
    const nape = this.boss.getNapeWorldPos ? this.boss.getNapeWorldPos() : null;
    if (nape && pos.distanceTo(nape) < 1.3 + slack) return { part: 'nape', point: nape };
    let best = null;
    let bestD = Infinity;
    for (const kp of this.boss.kinematicParts) {
      const p = this._v.set(kp.body.position.x, kp.body.position.y, kp.body.position.z);
      const s = kp.body.shapes[0];
      const rad = s.radius || s.radiusTop || 2.0;
      const d = pos.distanceTo(p) - rad;
      if (d < slack && d < bestD) {
        bestD = d;
        best = { part: kp.mesh.userData.bossPart, point: pos.clone() };
      }
    }
    return best;
  }

  _endBolt(i) {
    const b = this.bolts[i];
    this.scene.remove(b.core, b.halo);
    this.bolts.splice(i, 1);
  }

  update(dt) {
    // bolts
    const tp = this._tp;
    const prev = this._prev;
    const seg = this._seg;
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.life -= dt;
      if (b.target && b.target.parent) {
        // gentle homing toward the aimed part
        b.target.getWorldPosition(tp);
        tp.sub(b.pos).normalize().multiplyScalar(70);
        b.vel.lerp(tp, Math.min(1, dt * 5));
      }
      prev.copy(b.pos);
      b.pos.addScaledVector(b.vel, dt);
      b.core.position.copy(b.pos);
      b.halo.position.copy(b.pos);
      b.trail += dt;
      if (b.trail > 0.035) {
        b.trail = 0;
        this.vfx._spawnSprite(b.pos, Math.random() < 0.65 ? GOLD : CYAN, 0.45, new THREE.Vector3(), 0.20, 0, -1.2);
      }

      const hit = this.boss.isDead ? null : this._bossPartNear(b.pos, 0.55);
      if (hit) {
        const res = this.boss.takeDamage(62, hit.part, b.pos.clone(), 1.0);
        if (res.finalDamage > 0 || res.label) this.onDamagePopup(b.pos.clone(), res.finalDamage, res.isCrit, res.label);
        this.vfx.spawnHitBurst(b.pos, res.isCrit ? 0xffe27a : GOLD, res.isCrit ? 14 : 7);
        if (res.isCrit && this.onImpact) this.onImpact(0.55);
        this.onCameraShake(res.isCrit ? 0.22 : 0.06);
        this._endBolt(i);
        continue;
      }
      // walls, roofs, ground
      seg.copy(b.pos).sub(prev);
      const segLen = seg.length();
      let wall = b.pos.y <= 0.15;
      if (!wall && segLen > 0) {
        this.raycaster.set(prev, seg.divideScalar(segLen));
        this.raycaster.far = segLen;
        wall = this.raycaster.intersectObjects(this.gameWorld.grappleTargets, false).length > 0;
      }
      if (wall || b.life <= 0) {
        if (wall) this.vfx.spawnHitBurst(b.pos, GOLD, 5);
        this._endBolt(i);
      }
    }

    // channel: the rune circle grows in front of the staff, light gathers, then the beam goes
    if (this.channel) {
      const c = this.channel;
      c.t += dt;
      const k = Math.min(1, c.t / c.dur);
      const from = this._tipOf(c.player);
      const dir = this._dir;
      c.camera.getWorldDirection(dir);
      c.circle.position.copy(from).addScaledVector(dir, 0.75);
      c.circle.lookAt(c.circle.position.x + dir.x, c.circle.position.y + dir.y, c.circle.position.z + dir.z);
      c.circle.rotateZ(c.t * 3);
      c.circle.scale.setScalar(0.45 + k * 1.65);
      c.circle.material.opacity = 0.35 + k * 0.6;
      c.tick += dt;
      if (c.tick > 0.055) {
        c.tick = 0;
        const off = new THREE.Vector3((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
        this.vfx._spawnSprite(from.clone().add(off), Math.random() < 0.5 ? CYAN : GOLD, 0.5, off.multiplyScalar(-2.6), 0.34, 0, -1);
      }
      if (c.player.isDead) {
        this._endChannel();
      } else if (c.t >= c.dur) {
        this._endChannel();
        this._fireBeam(c.player, c.camera);
      }
    }

    // fading beams
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
      bm.t += dt;
      const k = 1 - bm.t / bm.life;
      bm.parts.forEach((m, j) => {
        const r = bm.radii[j] * (0.35 + 0.65 * k) * (1 + Math.sin(bm.t * 60 + j) * 0.06);
        m.scale.x = r;
        m.scale.z = r;
        m.material.opacity = Math.max(0, k) * (j === 0 ? 0.95 : j === 1 ? 0.58 : 0.34);
      });
      if (bm.t >= bm.life) {
        for (const m of bm.parts) {
          this.scene.remove(m);
          m.material.dispose();
        }
        this.beams.splice(i, 1);
      }
    }
  }

  _endChannel() {
    const c = this.channel;
    if (!c) return;
    this.scene.remove(c.circle);
    c.circle.material.dispose();
    this.channel = null;
  }
}
