import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { sound } from './audio.js';
import { createSurveyBannerTexture } from './textures.js';
import { createAnimeMaterial, addAnimeOutline, MotionRibbon } from './animeShader.js';
import { createWaferShield, createCaptainMesh } from './captain.js';
import { createMageMesh } from './mage.js';

// Sculpted Split-Tail Swallowtail Haori Panels (graceful curved cloth panels that part in the middle
// so the sculpted waist, pleated Hakama, and hip-mounted curved ODM cylinders NEVER clip or look like a lampshade!)
function createSwallowtailHaoriGeometry() {
  const segU = 28;
  const segV = 20;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = upper shoulders/collar, 1 = flowing hem
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU; // 0 = left front edge, 0.5 = center back spine, 1 = right front edge

      // Swallowtail split notch in lower center back (v > 0.45 around u = 0.5 curves up gracefully!)
      const centerDist = Math.abs(u - 0.5) * 2.0; // 0 at spine -> 1 at outer edge
      const notchRaise = Math.exp(-Math.pow(centerDist / 0.26, 2)) * Math.max(0, v - 0.35) * 0.42;

      const y = -v * 0.96 + notchRaise;
      const rx = THREE.MathUtils.lerp(0.28, 0.52, Math.pow(v, 0.85));
      const rz = THREE.MathUtils.lerp(0.18, 0.28, v);
      const zBack = THREE.MathUtils.lerp(0.01, 0.22, v * v);

      const angle = (u - 0.5) * Math.PI * 1.28;
      // Soft organic cloth waves along hem
      const drape = Math.sin(u * Math.PI * 8.0) * 0.026 * Math.pow(v, 0.9);

      const x = Math.sin(angle) * (rx + drape);
      const z = Math.cos(angle) * (rz + drape) + zBack;

      positions.push(x, y, z);
      uvs.push(u, 1.0 - v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + segU + 1;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, d, b, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Smooth S-Curved Tapered 3D Anime Hair Strand via CatmullRom Spline!
function createSmoothHairStrand(len = 0.34, rad = 0.048, flareOut = 0.12) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, -len * 0.35, flareOut * 0.35),
    new THREE.Vector3(0, -len * 0.72, flareOut * 0.78),
    new THREE.Vector3(0, -len, flareOut * 1.15),
  ]);
  const segT = 10;
  const segR = 7;
  const frames = curve.computeFrenetFrames(segT, false);
  const positions = [];
  const indices = [];

  for (let i = 0; i <= segT; i++) {
    const t = i / segT;
    const pt = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    // Smooth organic bulb-to-needle anime hair taper!
    const r = rad * Math.sin((1.0 - t * 0.92) * Math.PI * 0.5) * (1.0 - t * 0.82);

    for (let j = 0; j <= segR; j++) {
      const a = (j / segR) * Math.PI * 2;
      const cosA = Math.cos(a), sinA = Math.sin(a);
      // Slightly flattened ribbon cross-section like sculpted anime figure hair!
      const px = pt.x + (N.x * cosA * 0.65 + B.x * sinA * 1.15) * r;
      const py = pt.y + (N.y * cosA * 0.65 + B.y * sinA * 1.15) * r;
      const pz = pt.z + (N.z * cosA * 0.65 + B.z * sinA * 1.15) * r;
      positions.push(px, py, pz);
    }
  }

  for (let i = 0; i < segT; i++) {
    for (let j = 0; j < segR; j++) {
      const a = i * (segR + 1) + j;
      const b = a + segR + 1;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Curved Japanese Katana Blade Geometry (true Sori curvature + sharp kissaki tip — ZERO BoxGeometry!)
function createCurvedKatanaBladeGeometry(length = 1.48) {
  const seg = 14;
  const positions = [];
  const indices = [];

  for (let i = 0; i <= seg; i++) {
    const t = i / seg; // 0 = tsuba base, 1 = kissaki tip
    const z = -t * length;
    const soriY = Math.pow(t, 2.1) * 0.085; // graceful upward katana curve!
    const tipTaper = t > 0.86 ? (1.0 - (t - 0.86) / 0.14 * 0.88) : 1.0;
    const h = 0.048 * tipTaper;
    const w = 0.011 * tipTaper;

    // 4-vertex diamond/shinogi-zukuri katana cross-section (sharp edge down, spine up)
    positions.push(0, soriY + h * 0.5, z);       // mune (back spine)
    positions.push(w, soriY + h * 0.1, z);       // right shinogi ridge
    positions.push(0, soriY - h * 0.5, z);       // ha (razor cutting edge)
    positions.push(-w, soriY + h * 0.1, z);      // left shinogi ridge
  }

  for (let i = 0; i < seg; i++) {
    const base = i * 4;
    for (let k = 0; k < 4; k++) {
      const kn = (k + 1) % 4;
      indices.push(base + k, base + 4 + k, base + kn);
      indices.push(base + 4 + k, base + 4 + kn, base + kn);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const AIM_CENTER_ONLY = [[0, 0]];
// NDC offsets (x pre-divided by aspect at use): centre, then a ring of 8 at 0.05, then 8 at 0.1
const AIM_ASSIST_OFFSETS = [[0, 0]];
for (const r of [0.05, 0.1]) {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    AIM_ASSIST_OFFSETS.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
}

export const CAMERA_VIEWS = [
  { name: '標準肩後視角', dist: 5.6, height: 1.62, shoulder: 0.62 },
  { name: '遠景視角', dist: 10.5, height: 2.6, shoulder: 0.25 },
  { name: '近身視角', dist: 3.3, height: 1.5, shoulder: 0.55 },
];

export class Player {
  constructor(scene, physWorld, gameWorld, boss, vfx, heroBodyGeo, onSupplyRefill, heroType = 'scout', captainGeo = null) {
    this.scene = scene;
    this.physWorld = physWorld;
    this.gameWorld = gameWorld;
    this.boss = boss;
    this.vfx = vfx;
    this.heroBodyGeo = heroBodyGeo;
    this.onSupplyRefill = onSupplyRefill;

    this.maxHp = 100;
    this.hp = 100;
    this.maxGas = 100;
    this.gas = 100;
    this.invulnTimer = 0;
    this.isDead = false;
    this.isGrounded = false;
    this.spinAnim = 0;

    this.yaw = 0;
    this.pitch = 0.24;

    this.keys = {};
    this.mouseRight = false;
    this.touchMove = { x: 0, y: 0 }; // analog stick (phones): x = strafe, y = forward, -1..1
    this.aimAssist = false; // phones: grapple aim snaps to anchors near the crosshair

    // Shift with no wire out: tap = dash, hold = sprint (with a wire out it still reels in)
    this.dashCooldown = 0;
    this.shiftWasDown = false;
    this.sprinting = false;
    this.airBlinks = 2;
    this.spaceWasDown = false;
    this.lastSpaceTap = -9;
    this.clockT = 0;
    this.damageFilter = null; // magic shield hook

    // V cycles the camera: 0 shoulder, 1 wide, 2 close
    this.viewMode = 0;
    this.cam = { dist: 5.6, height: 1.62, shoulder: 0.62 };

    this.hooks = [
      this._createHookState(),
      this._createHookState(),
    ];
    this.raycaster = new THREE.Raycaster();
    this.maxGrappleRange = 98;

    this.body = new CANNON.Body({
      mass: 65,
      material: gameWorld.playerMat,
      shape: new CANNON.Sphere(0.82),
      fixedRotation: true,
      linearDamping: 0.08,
      // The controller drives this body by writing its velocity, which does not wake a sleeping body: after ~1 s
      // standing still on a roof / wall top / barrel it fell asleep and ignored all input (stuck in place).
      allowSleep: false,
    });
    this.body.position.set(0, 3.0, 36);
    this.physWorld.addBody(this.body);

    this.weaponModels = [];
    // 'scout' = the original corps hero; 'captain' = 台積電隊長 (throws his wafer shield, weapon slot 0);
    // 'mage' = 星見魔導士 (flies instead of using wires; bolts + star beam live in mage.js)
    this.heroType = heroType === 'captain' && captainGeo ? 'captain' : heroType === 'mage' ? 'mage' : 'scout';
    this.shieldInHand = true;
    this.equippedIndex = 0;
    this.throwAnim = 0;
    this.flying = false;
    this.castKick = 0;
    if (this.heroType === 'captain') this._buildCaptain(captainGeo);
    else if (this.heroType === 'mage') this._buildMage();
    else this._buildSeamlessAnimeHero();

    this.leftBladeRibbon = new MotionRibbon(scene, 24, 0.42, 0x38dcff, 0.94);
    this.rightBladeRibbon = new MotionRibbon(scene, 24, 0.42, 0x38dcff, 0.94);
    this.gasRibbon = new MotionRibbon(scene, 22, 0.32, 0xd8f6ff, 0.52);
  }

  _createHookState() {
    const cableGeo = new THREE.CylinderGeometry(0.026, 0.026, 1, 6, 1, true);
    cableGeo.translate(0, 0.5, 0);
    cableGeo.rotateX(Math.PI / 2);
    const cableMat = new THREE.MeshBasicMaterial({
      color: 0xc8f6ff,
      transparent: true,
      opacity: 0.92,
    });
    const cable = new THREE.Mesh(cableGeo, cableMat);
    cable.visible = false;
    cable.frustumCulled = false;
    this.scene.add(cable);

    const anchorDot = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.30, 0),
      new THREE.MeshBasicMaterial({ color: 0xffde66 })
    );
    anchorDot.visible = false;
    this.scene.add(anchorDot);

    return {
      active: false,
      targetMesh: null,
      localPoint: new THREE.Vector3(),
      worldPoint: new THREE.Vector3(),
      restLength: 20,
      cable,
      anchorDot,
    };
  }

  _buildSeamlessAnimeHero() {
    this.mesh = new THREE.Group();

    // 1. SEAMLESS 32,464-TRIANGLE SDF-SCULPTED HERO BODY (Jacket + Kimono Sleeves + Pleated Hakama + Kyahan + Boots!)
    const heroBodyMat = createAnimeMaterial({
      color: 0xffffff,
      shadowTint: 0x383656,
      rimColor: 0xffb266,
      coolRimColor: 0x7ac4ff,
      rimStrength: 0.65,
      useZoneColor: true,
    });
    this.bodyMesh = new THREE.Mesh(this.heroBodyGeo, heroBodyMat);
    this.bodyMesh.castShadow = true;
    addAnimeOutline(this.bodyMesh, 0.015, 0x0c0a14);
    this.mesh.add(this.bodyMesh);

    const skinMat = createAnimeMaterial({ color: 0xf6cfb2, shadowTint: 0x9c7282, skinSoftness: true });
    const hairMat = createAnimeMaterial({
      color: 0x1a1826,
      shadowTint: 0x0b0a14,
      rimColor: 0xd84858,
      coolRimColor: 0x7eb8ff,
      rimStrength: 0.80,
      hairSheen: true,
    });

    const capeTex = createSurveyBannerTexture();
    const cloakMat = createAnimeMaterial({
      map: capeTex,
      shadowTint: 0x1d3438,
      rimColor: 0xffc878,
      coolRimColor: 0x6ee2ff,
      rimStrength: 0.65,
      side: THREE.DoubleSide,
    });

    const gunmetalMat = createAnimeMaterial({
      color: 0x566278,
      shadowTint: 0x262c3e,
      rimColor: 0xffcc88,
      coolRimColor: 0x9ee0ff,
      rimStrength: 0.65,
    });
    const katanaSteelMat = createAnimeMaterial({
      color: 0xe6f6ff,
      shadowTint: 0x5e789c,
      rimColor: 0xffffff,
      coolRimColor: 0x66e2ff,
      rimStrength: 0.85,
      emissive: 0x2299cc,
      emissiveIntensity: 0.25,
    });
    const goldMat = createAnimeMaterial({
      color: 0xf2c456,
      shadowTint: 0x8a5c28,
      rimColor: 0xfff0aa,
      rimStrength: 0.75,
    });
    const corpsBlackMat = createAnimeMaterial({ color: 0x201e2c, shadowTint: 0x0c0a14, rimStrength: 0.5 });

    // 2. Flowing Swallowtail Haori Mantle (parts gracefully in lower back — ZERO lampshade stiffness or clipping!)
    const cloakGeo = createSwallowtailHaoriGeometry();
    this.cloakBasePos = cloakGeo.attributes.position.array.slice();
    this.cloak = new THREE.Mesh(cloakGeo, cloakMat);
    this.cloak.position.set(0, 0.70, 0.02);
    this.cloak.castShadow = true;
    addAnimeOutline(this.cloak, 0.012, 0x0a1614);
    this.mesh.add(this.cloak);

    // 3. Sculpted Anime Head + 24 Smooth S-Curved Tapered 3D Hair Strands!
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.205, 24, 20), skinMat);
    head.scale.set(0.91, 1.05, 0.95);
    head.position.set(0, 0.98, 0);
    addAnimeOutline(head, 0.016, 0x16101c);
    this.mesh.add(head);

    const hairCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.218, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.64),
      hairMat
    );
    hairCrown.position.set(0, 1.00, 0);
    addAnimeOutline(hairCrown, 0.016, 0x08070e);
    this.mesh.add(hairCrown);

    const longStrandGeo = createSmoothHairStrand(0.36, 0.052, 0.13);
    const midStrandGeo  = createSmoothHairStrand(0.26, 0.044, 0.10);
    for (let i = 0; i < 18; i++) {
      const angle = ((i / 17) - 0.5) * Math.PI * 1.48;
      const strand = new THREE.Mesh(i % 2 === 0 ? longStrandGeo : midStrandGeo, hairMat);
      strand.position.set(
        Math.sin(angle) * 0.165,
        1.08 + (i % 3) * 0.02,
        Math.cos(angle) * 0.165
      );
      strand.rotation.y = angle;
      strand.rotation.x = 0.14 + (i % 3) * 0.08;
      addAnimeOutline(strand, 0.009, 0x08070e);
      this.mesh.add(strand);
    }
    for (let s = -2; s <= 2; s++) {
      const crownLock = new THREE.Mesh(midStrandGeo, hairMat);
      crownLock.position.set(s * 0.055, 1.19 - Math.abs(s) * 0.02, -0.02);
      crownLock.rotation.x = 0.65;
      crownLock.rotation.z = -s * 0.32;
      this.mesh.add(crownLock);
    }

    // 4. Sleek Curved Cylindrical ODM Hip Pods (mounted cleanly on outer hips BELOW Haori — ZERO clipping!)
    for (const side of [-1, 1]) {
      const podGroup = new THREE.Group();
      podGroup.position.set(side * 0.34, -0.08, 0.04);
      podGroup.rotation.z = -side * 0.22;
      podGroup.rotation.x = -0.24;

      const canister = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.66, 8, 12), gunmetalMat);
      canister.rotation.x = Math.PI / 2;
      addAnimeOutline(canister, 0.011, 0x0e121c);
      podGroup.add(canister);

      const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 14), goldMat);
      goldRing.position.z = 0.24;
      podGroup.add(goldRing);

      this.mesh.add(podGroup);
    }

    this.weaponModels = this._buildWeaponModels();
    this.scene.add(this.mesh);
  }

  // The four corps weapon models (blades, thunder spears, cannon, cryo core), added to this.mesh
  _buildWeaponModels() {
    const gunmetalMat = createAnimeMaterial({
      color: 0x566278,
      shadowTint: 0x262c3e,
      rimColor: 0xffcc88,
      coolRimColor: 0x9ee0ff,
      rimStrength: 0.65,
    });
    const katanaSteelMat = createAnimeMaterial({
      color: 0xe6f6ff,
      shadowTint: 0x5e789c,
      rimColor: 0xffffff,
      coolRimColor: 0x66e2ff,
      rimStrength: 0.85,
      emissive: 0x2299cc,
      emissiveIntensity: 0.25,
    });
    const goldMat = createAnimeMaterial({
      color: 0xf2c456,
      shadowTint: 0x8a5c28,
      rimColor: 0xfff0aa,
      rimStrength: 0.75,
    });
    const corpsBlackMat = createAnimeMaterial({ color: 0x201e2c, shadowTint: 0x0c0a14, rimStrength: 0.5 });

    // 0: Twin Curved Nichirin Katana Blades!
    const bladesGroup = new THREE.Group();
    this.bladeTips = [];
    const katanaGeo = createCurvedKatanaBladeGeometry(1.48);
    for (const side of [-1, 1]) {
      const katana = new THREE.Group();
      katana.position.set(side * 0.43, 0.30, -0.34);
      katana.rotation.y = -side * 0.08;

      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.022, 0.32, 10), corpsBlackMat);
      hilt.rotation.x = Math.PI / 2;
      hilt.position.z = 0.14;
      katana.add(hilt);

      const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.016, 16), goldMat);
      tsuba.rotation.x = Math.PI / 2;
      tsuba.position.z = -0.02;
      katana.add(tsuba);

      const blade = new THREE.Mesh(katanaGeo, katanaSteelMat);
      blade.position.z = -0.03;
      addAnimeOutline(blade, 0.006, 0x0d2238);
      katana.add(blade);

      const tipObj = new THREE.Object3D();
      tipObj.position.set(0, 0.08, -1.50);
      katana.add(tipObj);
      this.bladeTips.push(tipObj);
      bladesGroup.add(katana);
    }
    this.mesh.add(bladesGroup);

    // 1: Twin Thunder-Breathing Spears
    const spearsGroup = new THREE.Group();
    const spearTipMat = new THREE.MeshStandardMaterial({
      color: 0xffaa33,
      emissive: 0xff6600,
      emissiveIntensity: 1.8,
    });
    for (const side of [-1, 1]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 1.45, 12), gunmetalMat);
      tube.rotation.x = Math.PI / 2;
      tube.position.set(side * 0.45, 0.36, -0.58);
      addAnimeOutline(tube, 0.012, 0x101420);
      spearsGroup.add(tube);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.38, 12), spearTipMat);
      cone.rotation.x = -Math.PI / 2;
      cone.position.set(side * 0.45, 0.36, -1.45);
      spearsGroup.add(cone);
    }
    spearsGroup.visible = false;
    this.mesh.add(spearsGroup);

    // 2: Flame-Dragon Sculpted Heavy Cannon
    const cannonGroup = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 1.62, 16), gunmetalMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0.42, 0.70, -0.45);
    addAnimeOutline(barrel, 0.015, 0x101218);
    cannonGroup.add(barrel);
    const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.030, 8, 18), goldMat);
    muzzleRing.position.set(0.42, 0.70, -1.25);
    cannonGroup.add(muzzleRing);
    cannonGroup.visible = false;
    this.mesh.add(cannonGroup);

    // 3: Frost Breathing Crystal Core
    const cryoGroup = new THREE.Group();
    const cryoCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 1),
      new THREE.MeshStandardMaterial({
        color: 0x7df0ff,
        emissive: 0x22c4ff,
        emissiveIntensity: 1.8,
      })
    );
    cryoCore.position.set(0.45, 0.42, -0.68);
    cryoGroup.add(cryoCore);
    cryoGroup.visible = false;
    this.mesh.add(cryoGroup);

    return [bladesGroup, spearsGroup, cannonGroup, cryoGroup];
  }

  // 台積電隊長: baked image-to-3D body + wafer shield (held on the left forearm when slot 0 is equipped, else on his back)
  _buildCaptain(geo) {
    this.mesh = new THREE.Group();
    const cap = createCaptainMesh(geo);
    this.bodyMesh = cap.mesh;
    this.mesh.add(cap.mesh);
    this.cloak = null;

    const models = this._buildWeaponModels();
    this.mesh.remove(models[0]); // no katanas: slot 0 is the shield
    const shieldSlot = new THREE.Group();
    this.weaponModels = [shieldSlot, models[1], models[2], models[3]];

    const lh = cap.leftHand, bb = cap.bbox;
    this.heldShield = createWaferShield(0.46);
    this.heldShield.rotation.y = Math.PI; // wafer face forward (-z)
    this.heldShield.position.set(lh.x + 0.12, lh.y + 0.16, Math.min(lh.z, 0) - 0.2);
    this.mesh.add(this.heldShield);

    this.backShield = createWaferShield(0.46);
    this.backShield.position.set(0, bb.min.y + (bb.max.y - bb.min.y) * 0.66, bb.max.z * 0.8 + 0.08);
    this.mesh.add(this.backShield);

    // blade-trail anchors at the hands (the trails stay off for the captain)
    this.bladeTips = [cap.leftHand, cap.rightHand].map((v) => {
      const o = new THREE.Object3D();
      o.position.copy(v);
      this.mesh.add(o);
      return o;
    });
    this.scene.add(this.mesh);
    this._updateShieldVisual();
  }

  _buildMage() {
    const m = createMageMesh(this.vfx.glowTex);
    this.mesh = m.group;
    this.mage = m;
    this.cloak = m.cape;
    this.cloakBasePos = m.capeBase;
    this.weaponModels = []; // the staff is always in hand
    this.bladeTips = [m.armL.hand, m.armR.hand];
    this.scene.add(this.mesh);
  }

  // world position of the staff's star crystal (where bolts and the beam start)
  getStaffTip() {
    if (this.mage) return this.mage.crystal.getWorldPosition(new THREE.Vector3());
    return this.getPosition().add(new THREE.Vector3(0, 0.9, 0));
  }

  // 飛行: Space takes off / rises, move keys steer along the camera (look down + forward = dive), Shift boosts.
  // Flying spends the 飛行魔力 bar (player.gas); empty = you drop. Lands by touching ground or a roof.
  _mageMove(dt, camera, moveInput, forward, right, shiftDown, spaceDown) {
    const v = this.body.velocity;
    const moving = moveInput.lengthSq() > 0.02;
    if (!this.flying) {
      const runSpeed = shiftDown ? 18 : 13;
      const grip = this.isGrounded ? 11 : 2.5;
      v.x = THREE.MathUtils.lerp(v.x, moveInput.x * runSpeed, Math.min(1, dt * grip));
      v.z = THREE.MathUtils.lerp(v.z, moveInput.z * runSpeed, Math.min(1, dt * grip));
      if (spaceDown && !this.spaceWasDownMage && this.gas > 12) {
        this.flying = true;
        v.y = Math.max(v.y, 9);
        this.isGrounded = false;
        sound.playWhoosh(true);
        this.vfx.spawnShockwave(this.getPosition().add(new THREE.Vector3(0, -0.8, 0)), 0x9ff4ff, 5);
      }
      const regen = this.isGrounded ? 24 : 6;
      this.gas = Math.min(this.maxGas, this.gas + regen * dt);
    } else {
      const look = new THREE.Vector3();
      camera.getWorldDirection(look);
      const f = moveInput.dot(forward);
      const r = moveInput.dot(right);
      const boost = shiftDown && moving;
      const speed = boost ? 27 : 16;
      const tgt = new THREE.Vector3().addScaledVector(look, f * speed).addScaledVector(right, r * speed);
      if (spaceDown) tgt.y += 11;
      const k = Math.min(1, dt * 3.2);
      v.x = THREE.MathUtils.lerp(v.x, tgt.x, k);
      v.y = THREE.MathUtils.lerp(v.y, tgt.y, k) + 24 * dt; // cancel the world's gravity: hover
      v.z = THREE.MathUtils.lerp(v.z, tgt.z, k);
      if (this.body.position.y > 70 && v.y > 0) v.y = 0;

      const drain = boost ? 14 : moving || spaceDown ? 6.5 : 2.5;
      this.gas = Math.max(0, this.gas - drain * dt);
      if (moving && Math.random() < (boost ? 0.9 : 0.45)) {
        const p = this.getPosition().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, -0.5, (Math.random() - 0.5) * 0.5));
        this.vfx._spawnSprite(p, Math.random() < 0.6 ? 0x9ff4ff : 0xc7a6ff, 0.32, new THREE.Vector3(0, -0.6, 0), 0.5, 0, -0.4);
      }
      if (this.gas <= 0) {
        this.flying = false; // out of flight mana: drop
        sound.playBeep(320);
      } else if (this.isGrounded && !spaceDown && v.y < 0.6) {
        this.flying = false; // touched down
      }
    }
    this.spaceWasDownMage = spaceDown;
    sound.setGasJet(false);
  }

  _updateShieldVisual() {
    if (!this.heldShield) return;
    this.heldShield.visible = this.shieldInHand && this.equippedIndex === 0;
    this.backShield.visible = this.shieldInHand && this.equippedIndex !== 0;
  }

  // shield thrown / caught (weapons.js)
  setShieldInHand(v) {
    this.shieldInHand = v;
    this._updateShieldVisual();
  }

  // where the shield leaves from / returns to
  getShieldAnchor() {
    if (this.heldShield && this.heldShield.visible) return this.heldShield.getWorldPosition(new THREE.Vector3());
    return this.getPosition().add(new THREE.Vector3(0, 0.9, 0));
  }

  triggerThrowAnimation() {
    this.throwAnim = 0.28;
  }

  setEquippedWeapon(index) {
    this.equippedIndex = index;
    this._updateShieldVisual();
    for (let i = 0; i < this.weaponModels.length; i++) {
      this.weaponModels[i].visible = i === index;
    }
  }

  getPosition() {
    return new THREE.Vector3(this.body.position.x, this.body.position.y, this.body.position.z);
  }

  getSpeed() {
    return this.body.velocity.length();
  }

  triggerSpinAnimation() {
    this.spinAnim = 0.36;
  }

  refillFromSupply() {
    this.gas = this.maxGas;
    this.hp = Math.min(this.maxHp, this.hp + 30);
    sound.playBeep(880);
    sound.playBeep(1320);
    if (this.onSupplyRefill) this.onSupplyRefill();
  }

  takeDamage(amount, knockbackVec) {
    if (this.invulnTimer > 0 || this.isDead) return;
    if (this.damageFilter) {
      const f = this.damageFilter(amount, knockbackVec);
      amount = f.amount;
      knockbackVec = f.knock;
      if (f.blocked) {
        // shield held: keep the wires, take a nudge instead of a launch
        this.hp = Math.max(0, this.hp - amount);
        this.invulnTimer = 0.6;
        if (knockbackVec) this.body.velocity.set(this.body.velocity.x + knockbackVec.x, this.body.velocity.y + Math.max(0, knockbackVec.y), this.body.velocity.z + knockbackVec.z);
        if (this.hp <= 0) this.isDead = true;
        return;
      }
    }
    this.hp = Math.max(0, this.hp - amount);
    this.invulnTimer = 1.15;
    sound.playPlayerHurt();

    this.releaseHook(0);
    this.releaseHook(1);

    if (knockbackVec) {
      this.body.velocity.set(knockbackVec.x, Math.max(knockbackVec.y, 12), knockbackVec.z);
    }

    if (this.hp <= 0) {
      this.isDead = true;
    }
  }

  checkAimTarget(camera) {
    const targets = [...this.boss.hitMeshes, ...this.gameWorld.grappleTargets];
    this.raycaster.far = this.maxGrappleRange;
    // direct hit first; on phones also try two rings around the crosshair so thumbs don't have to be pixel-exact
    const offsets = this.aimAssist ? AIM_ASSIST_OFFSETS : AIM_CENTER_ONLY;
    const ndc = new THREE.Vector2();
    for (const [ox, oy] of offsets) {
      ndc.set(ox / Math.max(0.5, camera.aspect), oy);
      this.raycaster.setFromCamera(ndc, camera);
      const hits = this.raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        const obj = hits[0].object;
        return {
          inRange: true,
          isBoss: !!obj.userData.isBoss,
          bossPart: obj.userData.bossPart || null,
          distance: hits[0].distance,
          point: hits[0].point,
          object: obj,
          assisted: ox !== 0 || oy !== 0,
        };
      }
    }
    return { inRange: false, isBoss: false, bossPart: null, distance: 0 };
  }

  // 瞬步 (blink step): Shift tapped with no wire out, or Space tapped twice in the air. A short teleport along the
  // move direction (or facing) that stops short of walls; two blinks per air time, refilled on landing / hooking.
  dash() {
    return this.blink();
  }

  blink() {
    if (this.isDead || this.dashCooldown > 0) return false;
    if (!this.isGrounded && this.airBlinks <= 0) return false;
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const dir = this._moveInput(forward, right);
    if (dir.lengthSq() < 0.01) dir.copy(forward);
    dir.normalize();
    const start = this.getPosition();
    let dist = 8;
    this.raycaster.set(start.clone().add(new THREE.Vector3(0, 0.3, 0)), dir);
    this.raycaster.far = dist + 1;
    const hit = this.raycaster.intersectObjects([...this.gameWorld.grappleTargets, ...this.boss.hitMeshes], false)[0];
    if (hit) dist = Math.max(0, hit.distance - 1.0);
    const end = start.clone().addScaledVector(dir, dist);
    this.body.position.set(end.x, Math.max(0.9, end.y), end.z);
    const v = this.body.velocity;
    v.set(dir.x * 15, this.isGrounded ? v.y : Math.max(v.y, 2.5), dir.z * 15);
    if (!this.isGrounded) this.airBlinks--;
    this.dashCooldown = 0.3;
    this.invulnTimer = Math.max(this.invulnTimer, 0.25);
    sound.playWhoosh ? sound.playWhoosh(false) : sound.playGrappleShoot();
    // afterimage trail between the two points
    for (let i = 0; i <= 8; i++) {
      const p = start.clone().lerp(end, i / 8);
      this.vfx.spawnHitBurst(p, 0x8fe9ff, 2, false);
    }
    this.vfx.spawnFlashLight(end, 0x8fe9ff, 28, 16, 0.16);
    this.vfx.spawnShockwave(start.clone(), 0x8fe9ff, 2.4);
    return true;
  }

  cycleView() {
    this.viewMode = (this.viewMode + 1) % CAMERA_VIEWS.length;
    return CAMERA_VIEWS[this.viewMode].name;
  }

  _moveInput(forward, right) {
    const moveInput = new THREE.Vector3();
    if (this.keys['KeyW']) moveInput.add(forward);
    if (this.keys['KeyS']) moveInput.sub(forward);
    if (this.keys['KeyD']) moveInput.add(right);
    if (this.keys['KeyA']) moveInput.sub(right);
    if (moveInput.lengthSq() > 0) moveInput.normalize();
    const tx = this.touchMove.x;
    const ty = this.touchMove.y;
    const tl = Math.hypot(tx, ty);
    if (tl > 0.12) {
      // analog stick: direction + how far it is pushed
      moveInput.copy(forward).multiplyScalar(ty).addScaledVector(right, tx);
      if (tl > 1) moveInput.divideScalar(tl);
    }
    return moveInput;
  }

  shootHook(slot, camera) {
    if (this.isDead || this.heroType === 'mage') return false;
    const aim = this.checkAimTarget(camera);
    if (!aim.inRange) return false;

    const h = this.hooks[slot];
    h.active = true;
    h.targetMesh = aim.object;
    h.localPoint.copy(aim.object.worldToLocal(aim.point.clone()));
    h.worldPoint.copy(aim.point);
    h.restLength = Math.max(4, this.getPosition().distanceTo(aim.point) * 0.92);
    h.cable.visible = true;
    h.anchorDot.visible = true;

    sound.playGrappleShoot();
    sound.playGrappleAttach();
    this.vfx.spawnHitBurst(aim.point, 0x99f2ff, 8);

    const toAnchor = aim.point.clone().sub(this.getPosition()).normalize();
    this.body.velocity.x += toAnchor.x * 11;
    this.body.velocity.y = Math.max(this.body.velocity.y + toAnchor.y * 11, 7.5);
    this.body.velocity.z += toAnchor.z * 11;
    return true;
  }

  releaseHook(slot) {
    const h = this.hooks[slot];
    h.active = false;
    h.targetMesh = null;
    h.cable.visible = false;
    h.anchorDot.visible = false;
  }

  hasActiveHook() {
    return this.hooks[0].active || this.hooks[1].active;
  }

  update(dt, time, camera, shakeAmount) {
    if (this.invulnTimer > 0) this.invulnTimer -= dt;

    const pos = this.getPosition();
    this.isGrounded = pos.y <= 1.15 || (Math.abs(this.body.velocity.y) < 0.25 && this._isNearSurface(pos));

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    const moveInput = this._moveInput(forward, right);

    const shiftDown = !!(this.keys['ShiftLeft'] || this.keys['ShiftRight']);
    const reeling = shiftDown || this.mouseRight;
    const boosting = !!this.keys['Space'];
    let usingGas = false;

    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    this.clockT += dt;
    if (this.isGrounded || this.hasActiveHook()) this.airBlinks = 2;
    const mage = this.heroType === 'mage';
    if (shiftDown && !this.shiftWasDown && !this.hasActiveHook() && !mage) this.blink();
    this.shiftWasDown = shiftDown;
    // Space twice quickly in the air = blink as well (holding it still burns gas)
    const spaceDown = !!this.keys['Space'];
    if (spaceDown && !this.spaceWasDown) {
      if (!mage && !this.isGrounded && !this.hasActiveHook() && this.clockT - this.lastSpaceTap < 0.3) this.blink();
      this.lastSpaceTap = this.clockT;
    }
    this.spaceWasDown = spaceDown;
    this.sprinting = shiftDown && !this.hasActiveHook() && this.isGrounded && moveInput.lengthSq() > 0.04;

    if (!this.isDead && mage) {
      this._mageMove(dt, camera, moveInput, forward, right, shiftDown, spaceDown);
    } else if (!this.isDead) {
      if (this.isGrounded && !this.hasActiveHook()) {
        const runSpeed = this.sprinting ? 21 : 14.5;
        // a fresh dash glides for ~0.2 s before normal running grip takes over again
        const grip = this.dashCooldown > 0.35 ? 1.5 : 11;
        this.body.velocity.x = THREE.MathUtils.lerp(this.body.velocity.x, moveInput.x * runSpeed, Math.min(1, dt * grip));
        this.body.velocity.z = THREE.MathUtils.lerp(this.body.velocity.z, moveInput.z * runSpeed, Math.min(1, dt * grip));
        if (boosting) {
          this.body.velocity.y = 13.5;
          this.isGrounded = false;
          sound.playGrappleShoot();
        }
      } else {
        const airAccel = this.hasActiveHook() ? 24 : 18;
        this.body.velocity.x += moveInput.x * airAccel * dt;
        this.body.velocity.z += moveInput.z * airAccel * dt;

        if (boosting && this.gas > 1) {
          usingGas = true;
          this.gas = Math.max(0, this.gas - 22 * dt);
          this.body.velocity.y += 34 * dt;
          const lookDir = new THREE.Vector3();
          camera.getWorldDirection(lookDir);
          this.body.velocity.x += lookDir.x * 16 * dt;
          this.body.velocity.z += lookDir.z * 16 * dt;
        }
      }

      let activeCount = 0;
      const pullSum = new THREE.Vector3();

      for (let i = 0; i < 2; i++) {
        const h = this.hooks[i];
        if (!h.active) continue;
        activeCount++;

        if (h.targetMesh) {
          h.worldPoint.copy(h.localPoint);
          h.targetMesh.localToWorld(h.worldPoint);
        }

        const toAnchor = h.worldPoint.clone().sub(pos);
        const dist = toAnchor.length();
        if (dist > 0.5) {
          const dir = toAnchor.divideScalar(dist);

          const vel = new THREE.Vector3(this.body.velocity.x, this.body.velocity.y, this.body.velocity.z);
          const radialVel = vel.dot(dir);
          if (dist > h.restLength && radialVel < 0) {
            this.body.velocity.x -= dir.x * radialVel * 0.92;
            this.body.velocity.y -= dir.y * radialVel * 0.92;
            this.body.velocity.z -= dir.z * radialVel * 0.92;
          }

          let pullAccel = 36;
          if (reeling && this.gas > 1) {
            usingGas = true;
            this.gas = Math.max(0, this.gas - 12 * dt);
            pullAccel = 66;
            h.restLength = Math.max(3.5, Math.min(h.restLength, dist - 14 * dt));
          } else {
            h.restLength = Math.min(h.restLength, dist);
          }

          pullSum.addScaledVector(dir, pullAccel);

          if (pos.y < h.worldPoint.y) {
            pullSum.y += 11;
          }
        }
      }

      if (activeCount > 0) {
        pullSum.divideScalar(Math.sqrt(activeCount));
        this.body.velocity.x += pullSum.x * dt;
        this.body.velocity.y += pullSum.y * dt;
        this.body.velocity.z += pullSum.z * dt;
      }

      const maxSpd = 42;
      const curSpd = this.body.velocity.length();
      if (curSpd > maxSpd) {
        this.body.velocity.scale(maxSpd / curSpd, this.body.velocity);
      }

      if (!usingGas) {
        const regen = this.isGrounded ? 18 : 5.5;
        this.gas = Math.min(this.maxGas, this.gas + regen * dt);
      }

      sound.setGasJet(usingGas);
      if (usingGas && Math.random() < 0.72) {
        const velDir = new THREE.Vector3(this.body.velocity.x, this.body.velocity.y, this.body.velocity.z);
        if (velDir.lengthSq() < 1) velDir.copy(forward);
        else velDir.normalize();
        this.vfx.spawnGasPuff(pos.clone().add(new THREE.Vector3(0, 0.2, 0)), velDir);
      }
    } else {
      sound.setGasJet(false);
    }

    // Arena boundary: clamp the position AND drop the outward velocity, otherwise air control / wire pull keeps
    // piling speed into the invisible wall and the player sticks to it until that speed is cancelled
    const lim = this.gameWorld.arenaRadius - 2;
    for (const k of ['x', 'z']) {
      const p = this.body.position[k];
      if (Math.abs(p) > lim) {
        this.body.position[k] = Math.sign(p) * lim;
        if (this.body.velocity[k] * Math.sign(p) > 0) this.body.velocity[k] = 0;
      }
    }
    if (this.body.position.y < 0.82) {
      this.body.position.y = 0.82;
      if (this.body.velocity.y < 0) this.body.velocity.y = 0;
    }

    const updatedPos = this.getPosition();
    const spd = this.getSpeed();
    this.mesh.position.copy(updatedPos);
    if (this.isGrounded && spd > 1.2) {
      // Subtle organic running bob!
      this.mesh.position.y += Math.abs(Math.sin(time * 14)) * 0.08;
      this.mesh.rotation.z = Math.sin(time * 14) * 0.04;
    } else {
      this.mesh.rotation.z = 0;
    }
    this.mesh.rotation.y = this.yaw;

    if (this.spinAnim > 0) {
      this.spinAnim -= dt;
      this.mesh.rotation.y += (this.spinAnim / 0.36) * Math.PI * 4;
      this.mesh.rotation.x = 0.36;
    } else {
      this.mesh.rotation.x = this.isGrounded ? 0 : THREE.MathUtils.clamp(-spd * 0.015, -0.45, 0);
    }

    if (this.mage) {
      const m = this.mage;
      if (this.flying) this.mesh.position.y += Math.sin(time * 2.6) * 0.07;
      m.aura.material.opacity = THREE.MathUtils.lerp(m.aura.material.opacity, this.flying ? 0.6 : 0, Math.min(1, dt * 6));
      m.aura.rotation.z = time * 1.4;
      m.crystal.rotation.y = time * 2.2;
      m.crystal.position.y = 0.1 + Math.sin(time * 3) * 0.02;
      if (m.halo) m.halo.material.opacity = 0.6 + Math.sin(time * 5) * 0.15 + this.castKick * 1.2;
      if (this.castKick > 0) this.castKick = Math.max(0, this.castKick - dt);
      // staff thrust forward on each cast
      m.armR.pivot.rotation.x = -0.62 - this.castKick * 2.2;
    }

    if (this.throwAnim > 0) {
      // quick shoulder twist into the throw
      this.throwAnim -= dt;
      this.mesh.rotation.y += Math.sin(Math.max(0, this.throwAnim / 0.28) * Math.PI) * 0.9;
    }

    // Swallowtail Haori Wind-Wave Vertex Physics!
    if (this.cloak) {
      this.cloak.rotation.x = 0.08 + Math.min(0.85, spd * 0.025);
      const cAttr = this.cloak.geometry.attributes.position;
      const cArr = cAttr.array;
      const cBase = this.cloakBasePos;
      const flutterAmp = 0.03 + Math.min(0.16, spd * 0.006);
      const flutterFreq = 7 + spd * 0.5;
      for (let i = 0; i < cAttr.count; i++) {
        const bx = cBase[i * 3];
        const by = cBase[i * 3 + 1];
        const flex = Math.max(0, -by / 0.96);
        cArr[i * 3 + 2] = cBase[i * 3 + 2] + Math.sin(time * flutterFreq + by * 5.0 + bx * 4.0) * flutterAmp * flex;
      }
      cAttr.needsUpdate = true;
    }

    this.mesh.updateMatrixWorld(true);
    const upVec = new THREE.Vector3(0, 1, 0);
    const bladeActive = this.heroType === 'scout' && this.equippedIndex === 0 && (this.spinAnim > 0 || spd > 12);
    if (this.spinAnim > 0) {
      this.leftBladeRibbon.setColor(0xff9922, 0xd81828);
      this.rightBladeRibbon.setColor(0xffdd44, 0xe02818);
    } else {
      this.leftBladeRibbon.setColor(0x4ae2ff, 0x0e52b5);
      this.rightBladeRibbon.setColor(0x4ae2ff, 0x0e52b5);
    }

    const tipL = this.bladeTips[0].getWorldPosition(new THREE.Vector3());
    const tipR = this.bladeTips[1].getWorldPosition(new THREE.Vector3());
    this.leftBladeRibbon.pushPoint(tipL, upVec, bladeActive, time);
    this.rightBladeRibbon.pushPoint(tipR, upVec, bladeActive, time);
    this.gasRibbon.pushPoint(updatedPos.clone().add(new THREE.Vector3(0, 0.16, 0)), right, usingGas, time);

    for (let i = 0; i < 2; i++) {
      const h = this.hooks[i];
      if (!h.active) continue;
      const sideOffset = right.clone().multiplyScalar(i === 0 ? -0.36 : 0.36);
      const start = updatedPos.clone().add(sideOffset).add(new THREE.Vector3(0, -0.05, 0));
      const dist = start.distanceTo(h.worldPoint);
      h.cable.position.copy(start);
      h.cable.lookAt(h.worldPoint);
      h.cable.scale.set(1, 1, Math.max(0.1, dist));
      h.anchorDot.position.copy(h.worldPoint);
      h.anchorDot.rotation.y = time * 6;
    }

    // Cinematic Hinokami-Chronicles Over-The-Shoulder Action Camera!
    const targetFov = 68 + Math.min(22, spd * 0.55);
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();

    // Hold C: the camera swings round to the hero's FRONT and looks at him (the chase camera only ever shows his
    // back). Movement keeps using the normal heading.
    this.frontView = THREE.MathUtils.lerp(this.frontView || 0, this.keys['KeyC'] ? 1 : 0, Math.min(1, dt * 5));
    const fv = this.frontView;
    const view = CAMERA_VIEWS[this.viewMode];
    const camLerp = Math.min(1, dt * 4);
    this.cam.dist = THREE.MathUtils.lerp(this.cam.dist, view.dist, camLerp);
    this.cam.height = THREE.MathUtils.lerp(this.cam.height, view.height, camLerp);
    this.cam.shoulder = THREE.MathUtils.lerp(this.cam.shoulder, view.shoulder, camLerp);
    const shoulderOffset = right.clone().multiplyScalar(this.cam.shoulder * (1 - fv));
    const camPivot = updatedPos.clone().add(new THREE.Vector3(0, this.cam.height - 0.72 * fv, 0)).add(shoulderOffset);
    const camYaw = this.yaw + Math.PI * fv;
    const camPitch = THREE.MathUtils.lerp(this.pitch, 0.1, fv);
    const camOffset = new THREE.Vector3(
      Math.sin(camYaw) * Math.cos(camPitch),
      -Math.sin(camPitch),
      Math.cos(camYaw) * Math.cos(camPitch)
    );
    const camDist = THREE.MathUtils.lerp(this.cam.dist, 3.6, fv);
    const desiredCamPos = camPivot.clone().addScaledVector(camOffset, camDist);
    desiredCamPos.y = Math.max(0.95, desiredCamPos.y);

    if (shakeAmount > 0.01) {
      desiredCamPos.x += (Math.random() - 0.5) * shakeAmount * 1.4;
      desiredCamPos.y += (Math.random() - 0.5) * shakeAmount * 1.4;
      desiredCamPos.z += (Math.random() - 0.5) * shakeAmount * 1.4;
    }

    camera.position.copy(desiredCamPos);
    const lookTarget = camPivot.clone().addScaledVector(camOffset, -30);
    if (fv > 0.001) lookTarget.lerp(updatedPos.clone().add(new THREE.Vector3(0, 0.75, 0)), fv);
    camera.lookAt(lookTarget);
  }

  _isNearSurface(pos) {
    const down = new THREE.Vector3(0, -1, 0);
    this.raycaster.set(pos, down);
    this.raycaster.far = 1.15;
    const hits = this.raycaster.intersectObjects(this.gameWorld.grappleTargets, false);
    return hits.length > 0;
  }
}
