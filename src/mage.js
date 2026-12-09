// 星見魔導士 (Star-gazer mage): an original hero with exactly three skills
//   魔法彈   magic bolts (hold to keep firing, they curve a little toward the aimed boss part)
//   飛行     flight instead of ODM gear (player.js: Space rises, look + move steers, Shift boosts)
//   星隕光束 a channelled star beam that pierces every boss part on its line (10 s recharge)
// Look: deep indigo robe, star-field cape, staff with a cyan star crystal. Procedural, toon-shaded.
import * as THREE from 'three';
import { sound } from './audio.js';
import { createAnimeMaterial, addAnimeOutline } from './animeShader.js';

export const MAGE_WEAPONS = [
  {
    id: 10,
    type: 'bolt',
    key: '1',
    name: '魔法彈',
    short: '追蹤魔彈',
    desc: '按住連發的魔力彈，會稍微轉向瞄準的部位；打中後頸一樣爆擊',
    cooldown: 0.17,
    maxAmmo: Infinity,
    reloadTime: 0,
    color: '#8ff0ff',
    auto: true,
  },
  {
    id: 11,
    type: 'beam',
    key: '2',
    name: '星隕光束',
    short: '貫穿光束',
    desc: '詠唱 0.8 秒後放出星光光束，貫穿線上每一個部位；10 秒充能一次',
    cooldown: 0.85,
    maxAmmo: 1,
    reloadTime: 10,
    color: '#c7a6ff',
  },
];

const CYAN = 0x9ff4ff;
const VIOLET = 0xc7a6ff;

// ---------------------------------------------------------------- textures
function starCapeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, '#2a3478');
  grd.addColorStop(1, '#141a46');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 256);
  let s = 11;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 80; i++) {
    const x = rnd() * 128;
    const y = rnd() * 240;
    g.globalAlpha = 0.45 + rnd() * 0.55;
    g.fillStyle = rnd() < 0.3 ? '#cdbfff' : '#a8f3ff';
    g.beginPath();
    g.arc(x, y, rnd() < 0.12 ? 1.7 : 0.8, 0, Math.PI * 2);
    g.fill();
  }
  const pts = [
    [26, 170],
    [46, 150],
    [66, 158],
    [84, 132],
    [102, 108],
    [90, 92],
  ];
  g.globalAlpha = 0.75;
  g.strokeStyle = '#9fe9ff';
  g.lineWidth = 1;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
  g.globalAlpha = 1;
  for (const [x, y] of pts) {
    g.fillStyle = '#effcff';
    g.beginPath();
    g.arc(x, y, 2.2, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#c6bdff';
  g.fillRect(0, 244, 128, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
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
    createAnimeMaterial({ color, shadowTint: 0x23234a, rimColor: 0xbfa9ff, coolRimColor: 0x8ff0ff, rimStrength: 0.7, ...extra });
  const robeMat = toon(0x2d377c, { side: THREE.DoubleSide });
  const innerMat = toon(0x4a3f86);
  const trimMat = toon(0xc6bdff, { rimColor: 0xffffff, shadowTint: 0x6a62a8 });
  const skinMat = createAnimeMaterial({ color: 0xf3d2bc, shadowTint: 0x9c7282, skinSoftness: true });
  const hairMat = createAnimeMaterial({
    color: 0x2c1f3e,
    shadowTint: 0x120c1c,
    rimColor: 0xb48cff,
    coolRimColor: 0x8ff0ff,
    rimStrength: 0.85,
    hairSheen: true,
  });
  const woodMat = toon(0x3d2c2a, { shadowTint: 0x170f12, rimColor: 0xffc890 });
  const silverMat = toon(0xdcdcf4, { rimColor: 0xffffff, shadowTint: 0x6c6c96 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xb8f8ff, toneMapped: false });

  const add = (mesh, outline = 0.012) => {
    mesh.castShadow = true;
    if (outline) addAnimeOutline(mesh, outline, 0x0c0a18);
    group.add(mesh);
    return mesh;
  };

  // robe: one lathe from the hem up to the collar
  const robePts = [
    [0.45, -0.84],
    [0.41, -0.62],
    [0.32, -0.26],
    [0.22, 0.08],
    [0.2, 0.28],
    [0.245, 0.5],
    [0.27, 0.62],
    [0.22, 0.72],
    [0.11, 0.8],
    [0.075, 0.86],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  add(new THREE.Mesh(new THREE.LatheGeometry(robePts, 28), robeMat));
  // front panel (lighter inner robe) and trims
  const panel = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.4, 0.98, 18, 1, true, Math.PI * 0.82, Math.PI * 0.36), innerMat);
  panel.position.set(0, -0.36, -0.012);
  panel.scale.set(1.04, 1, 1.04);
  add(panel, 0);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.448, 0.022, 6, 40), trimMat);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = -0.82;
  add(hem, 0);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.212, 0.026, 6, 28), trimMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.12;
  add(belt, 0);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.13, 20, 1, true), toon(0x1d2456, { side: THREE.DoubleSide }));
  collar.position.y = 0.8;
  add(collar);

  // head, hair, circlet
  const head = add(new THREE.Mesh(new THREE.SphereGeometry(0.165, 24, 18), skinMat), 0.01);
  head.position.set(0, 1.0, 0);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.183, 24, 16, 0, Math.PI * 2, 0, 1.95), hairMat);
  hairCap.position.set(0, 1.02, 0.02);
  hairCap.rotation.x = 0.62; // open toward the face
  add(hairCap, 0.01);
  const backHair = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.2, 6, 14), hairMat);
  backHair.position.set(0, 0.87, 0.085);
  backHair.scale.set(1.05, 1, 0.62);
  add(backHair, 0.01);
  for (let i = -2; i <= 2; i++) {
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.15, 5), hairMat);
    bang.position.set(i * 0.06, 1.07 - Math.abs(i) * 0.02, -0.135 + Math.abs(i) * 0.02);
    bang.rotation.set(-0.35, 0, i * 0.25 + Math.PI);
    add(bang, 0);
  }
  const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.009, 6, 32), silverMat);
  circlet.position.set(0, 1.07, 0.005);
  circlet.rotation.x = Math.PI / 2 - 0.2;
  add(circlet, 0);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.026), glowMat);
  gem.position.set(0, 1.065, -0.168);
  group.add(gem);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1b1430 });
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.019, 8, 6), eyeMat);
    eye.position.set(sx * 0.056, 0.99, -0.155);
    eye.scale.set(1, 1.35, 0.6);
    group.add(eye);
  }

  // arms: bell sleeves from the shoulders, hands at the cuffs
  const arm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.25, 0.66, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.14, 0.52, 14, 1, true), robeMat);
    sleeve.position.y = -0.26;
    sleeve.castShadow = true;
    addAnimeOutline(sleeve, 0.01, 0x0c0a18);
    pivot.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.137, 0.014, 6, 24), trimMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.515;
    pivot.add(cuff);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), skinMat);
    hand.position.y = -0.55;
    pivot.add(hand);
    group.add(pivot);
    return { pivot, hand };
  };
  const armL = arm(-1);
  armL.pivot.rotation.set(-0.12, 0, -0.22);
  const armR = arm(1);
  armR.pivot.rotation.set(-0.62, 0, 0.12);

  // staff in the right hand: dark wood, silver ring, floating star crystal
  const staff = new THREE.Group();
  staff.position.copy(armR.hand.position);
  staff.rotation.x = 0.52; // undo most of the arm's forward swing: the staff stands nearly upright
  armR.pivot.add(staff);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 1.72, 8), woodMat);
  shaft.position.y = -0.16;
  shaft.castShadow = true;
  addAnimeOutline(shaft, 0.008, 0x0c0a18);
  staff.add(shaft);
  const head2 = new THREE.Group();
  head2.position.y = 0.78;
  staff.add(head2);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.014, 6, 32), silverMat);
  ring.position.y = 0.1;
  head2.add(ring);
  const prong = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 6), silverMat);
  prong.position.y = 0.0;
  prong.rotation.z = Math.PI;
  head2.add(prong);
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), glowMat);
  crystal.position.y = 0.1;
  crystal.scale.set(0.8, 1.25, 0.8);
  head2.add(crystal);
  let halo = null;
  if (glowTex) {
    halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, color: CYAN, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    halo.scale.setScalar(0.55);
    crystal.add(halo);
  }

  // cape: hangs from the shoulders, fluttered by player.js (same scheme as the corps cloak)
  const capeGeo = new THREE.PlaneGeometry(0.8, 1.5, 6, 12);
  capeGeo.translate(0, -0.75, 0);
  const cp = capeGeo.attributes.position;
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i);
    cp.setZ(i, Math.cos((x / 0.4) * (Math.PI / 2)) * -0.07); // wrap a little round the back
  }
  capeGeo.computeVertexNormals();
  const capeMat = createAnimeMaterial({
    map: starCapeTexture(),
    shadowTint: 0x2a2a58,
    rimColor: 0xbfa9ff,
    coolRimColor: 0x8ff0ff,
    rimStrength: 0.6,
    side: THREE.DoubleSide,
  });
  const cape = new THREE.Mesh(capeGeo, capeMat);
  cape.position.set(0, 0.76, 0.2);
  cape.castShadow = true;
  group.add(cape);

  // magic circle under the feet while flying
  const aura = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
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
  aura.rotation.x = -Math.PI / 2;
  aura.position.y = -0.95;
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
    this.boltCore = new THREE.SpriteMaterial({ map: vfx.glowTex, color: 0xf2feff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    this.boltHalo = new THREE.SpriteMaterial({ map: vfx.glowTex, color: CYAN, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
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
    this.vfx._spawnSprite(from, CYAN, 0.8, new THREE.Vector3(), 0.12, 0, 2.5);
    this._sfx(1900, 820, 0.09, 0.05);
    player.castKick = 0.12;
  }

  startBeam(player, camera) {
    if (this.channel) return;
    const circle = new THREE.Mesh(
      this.circleGeo,
      new THREE.MeshBasicMaterial({
        map: magicCircleTexture(),
        color: VIOLET,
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
      if (res.finalDamage > 0 || res.label) this.onDamagePopup(h.point.clone(), res.finalDamage, res.isCrit, res.label);
      crit = crit || res.isCrit;
      this.vfx.spawnHitBurst(h.point, VIOLET, 22);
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
      m.renderOrder = 6;
      m.position.copy(from);
      m.quaternion.copy(q);
      m.scale.set(radius, length, radius);
      this.scene.add(m);
      return m;
    };
    this.beams.push({ parts: [mk(0xffffff, 0.95, 0.2), mk(CYAN, 0.55, 0.5), mk(VIOLET, 0.32, 1.0)], radii: [0.2, 0.5, 1.0], t: 0, life: 0.6 });

    // impact, sparks along the line, recoil
    this.vfx.spawnExplosion(end, 0xb48cff, 1.2);
    this.vfx.spawnShockwave(end, CYAN, 14);
    this.vfx.spawnFlashLight(end, 0xa8dcff, 90, 55, 0.45);
    this.vfx.spawnFlashLight(from, 0xc7a6ff, 50, 20, 0.3);
    this.gameWorld.applyExplosionImpulse(end, 9, 30);
    for (let k = 0; k < 16; k++) {
      const p = from.clone().lerp(end, Math.random());
      const v = new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 6);
      this.vfx._spawnSprite(p, Math.random() < 0.5 ? CYAN : VIOLET, 0.9, v, 0.6, -2, 1.2);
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
        this.vfx._spawnSprite(b.pos, Math.random() < 0.7 ? CYAN : VIOLET, 0.45, new THREE.Vector3(), 0.22, 0, -1.2);
      }

      const hit = this.boss.isDead ? null : this._bossPartNear(b.pos, 0.55);
      if (hit) {
        const res = this.boss.takeDamage(62, hit.part, b.pos.clone(), 1.0);
        if (res.finalDamage > 0 || res.label) this.onDamagePopup(b.pos.clone(), res.finalDamage, res.isCrit, res.label);
        this.vfx.spawnHitBurst(b.pos, res.isCrit ? 0xffe27a : CYAN, res.isCrit ? 16 : 8);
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
        if (wall) this.vfx.spawnHitBurst(b.pos, CYAN, 6);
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
      c.circle.position.copy(from).addScaledVector(dir, 0.7);
      c.circle.lookAt(c.circle.position.x + dir.x, c.circle.position.y + dir.y, c.circle.position.z + dir.z);
      c.circle.rotateZ(c.t * 3);
      c.circle.scale.setScalar(0.4 + k * 1.6);
      c.circle.material.opacity = 0.35 + k * 0.6;
      c.tick += dt;
      if (c.tick > 0.05) {
        c.tick = 0;
        const off = new THREE.Vector3((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
        this.vfx._spawnSprite(from.clone().add(off), Math.random() < 0.5 ? CYAN : VIOLET, 0.5, off.multiplyScalar(-2.6), 0.36, 0, -1);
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
        m.material.opacity = Math.max(0, k) * (j === 0 ? 0.95 : j === 1 ? 0.55 : 0.32);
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
    c.circle.material.dispose(); // the plane geometry is shared
    this.channel = null;
  }
}
