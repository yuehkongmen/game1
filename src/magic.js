import * as THREE from 'three';
import { sound } from './audio.js';
import { createParticleSprite } from './textures.js';

// Spell slots 5-9 of the hotbar (slots 1-4 stay the corps weapons). Tap = quick cast, hold = charge (up to
// CHARGE_FULL seconds) for a stronger version; charged casts cost up to twice the mana.
export const SPELLS = [
  {
    id: 'star',
    icon: '✨',
    name: '星光飛彈',
    color: '#ffe27a',
    hex: 0xffe27a,
    cost: 8,
    cooldown: 0.22,
    tap: '射出 1 枚會追蹤巨人的星光',
    charge: '集滿射出 5 枚星光，散開追蹤不同部位',
  },
  {
    id: 'fire',
    icon: '🔥',
    name: '火球術',
    color: '#ff7a3d',
    hex: 0xff7a3d,
    cost: 16,
    cooldown: 0.55,
    tap: '火球命中後爆炸',
    charge: '巨型火球：爆炸範圍加倍，大量累積失衡',
  },
  {
    id: 'thunder',
    icon: '⚡',
    name: '落雷召喚',
    color: '#a8dcff',
    hex: 0xa8dcff,
    cost: 22,
    cooldown: 1.0,
    tap: '在準心處落下一道雷',
    charge: '連續落下三道雷，最容易讓巨人跪地',
  },
  {
    id: 'wind',
    icon: '🌪️',
    name: '疾風之翼',
    color: '#8ff5cf',
    hex: 0x8ff5cf,
    cost: 10,
    cooldown: 0.6,
    tap: '朝視線方向疾衝（空中也能用，短暫無敵）',
    charge: '龍捲上升氣流：把自己送上高空，震開周圍並傷害巨人',
  },
  {
    id: 'bloom',
    icon: '🌸',
    name: '花之癒',
    color: '#ff9fd6',
    hex: 0xff9fd6,
    cost: 28,
    cooldown: 5,
    tap: '立即回復 15 HP',
    charge: '再於 4 秒內回復 30 HP，並補滿瓦斯',
  },
];

// Spell tiers (Z / X, phones: the 階 button): more power for more mana
export const TIERS = [
  { name: 'Ⅰ', label: '初階', cost: 1, power: 1, size: 1 },
  { name: 'Ⅱ', label: '中階', cost: 1.8, power: 1.6, size: 1.25 },
  { name: 'Ⅲ', label: '高階', cost: 2.8, power: 2.3, size: 1.55 },
];

const TAP_TIME = 0.15; // held shorter than this = plain tap cast
const CHARGE_FULL = 0.9; // seconds to a full charge
const _v = new THREE.Vector3();
const _w = new THREE.Vector3();
let petalTex = null;

export class SpellSystem {
  constructor({ scene, gameWorld, boss, vfx, player, onDamagePopup, onCameraShake, onImpact }) {
    this.scene = scene;
    this.gameWorld = gameWorld;
    this.boss = boss;
    this.vfx = vfx;
    this.player = player;
    this.onDamagePopup = onDamagePopup;
    this.onCameraShake = onCameraShake;
    this.onImpact = onImpact;

    this.list = SPELLS;
    this.maxMana = 100;
    this.mana = 100;
    this.current = 0;
    this.active = false;
    this.cooldowns = SPELLS.map(() => 0);
    this.charging = false;
    this.chargeHeld = 0;
    this.chargeTickTimer = 0;
    this.fullChargeAnnounced = false;
    this.fizzleTimer = 0; // > 0 just after a cast failed for lack of mana (HUD flashes the bar)

    this.tier = 0;
    this.power = 1;
    this.size = 1;
    // 護盾: held shield bubble (F / phone button) that soaks hits for mana
    this.shieldHeld = false;
    this.shieldOn = false;
    this.shieldFlash = 0;
    this._buildShield();

    this.onCast = null; // (spellId, chargeLevel)
    this.onSpellImpact = null; // (kind, point, object|null): story targets (yarn balls)
    this.extraTargets = []; // extra meshes spells can hit / stars can home onto

    this.projectiles = [];
    this.strikes = [];
    this.bolts = [];
    this.heals = [];
    this.time = 0;
    this.raycaster = new THREE.Raycaster();
    if (!petalTex) petalTex = createParticleSprite('petal');

    this._buildOrb();
  }

  // glowing spell orb held at the hero's right hand while a spell slot is selected
  _buildOrb() {
    const g = new THREE.Group();
    this.orbCoreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 1), this.orbCoreMat);
    this.orbHaloMat = new THREE.SpriteMaterial({
      map: this.vfx.glowTex,
      color: SPELLS[0].hex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.orbHalo = new THREE.Sprite(this.orbHaloMat);
    this.orbHalo.scale.setScalar(0.85);
    g.add(core, this.orbHalo);
    this.orbMotes = [];
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Sprite(this.orbHaloMat);
      m.scale.setScalar(0.18);
      g.add(m);
      this.orbMotes.push(m);
    }
    const p = this.player;
    if (p.heroType === 'captain' && p.bladeTips && p.bladeTips[1]) {
      g.position.copy(p.bladeTips[1].position).add(new THREE.Vector3(0, 0.2, -0.28));
    } else {
      g.position.set(0.42, 0.58, -0.55);
    }
    g.visible = false;
    p.mesh.add(g);
    this.orb = g;
  }

  get spell() {
    return SPELLS[this.current];
  }

  get tierInfo() {
    return TIERS[this.tier];
  }

  setTier(i) {
    this.tier = Math.max(0, Math.min(TIERS.length - 1, i));
    return TIERS[this.tier];
  }

  costOf(spell) {
    return spell.cost * TIERS[this.tier].cost;
  }

  _buildShield() {
    this.shieldMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 }, uAlpha: { value: 0 }, uFlash: { value: 0 }, uColor: { value: new THREE.Color(0x7fd8ff) } },
      vertexShader: `
        varying vec3 vN;
        varying vec3 vV;
        varying vec3 vP;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vV = normalize(cameraPosition - wp.xyz);
          vP = position;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uAlpha;
        uniform float uFlash;
        uniform vec3 uColor;
        varying vec3 vN;
        varying vec3 vV;
        varying vec3 vP;
        void main() {
          float fres = pow(max(1.0 - abs(dot(normalize(vN), vV)), 0.0001), 2.2);
          // hexagon-ish cells drifting upward
          vec2 uv = vec2(atan(vP.z, vP.x) * 3.0, vP.y * 4.0 - uTime * 0.6);
          vec2 g = abs(fract(uv) - 0.5);
          float cell = smoothstep(0.42, 0.5, max(g.x, g.y));
          float a = (fres * 0.9 + cell * 0.25 + 0.04) * uAlpha + uFlash * (0.35 + fres);
          gl_FragColor = vec4(uColor * (1.0 + uFlash * 1.5), a);
        }
      `,
    });
    this.shield = new THREE.Mesh(new THREE.SphereGeometry(1.55, 32, 20), this.shieldMat);
    this.shield.visible = false;
    this.scene.add(this.shield);
  }

  // Player.takeDamage runs hits through here: a raised shield soaks 85% for mana (and most of the knockback)
  filterDamage(amount, knock) {
    if (!this.shieldOn) return { amount, knock, blocked: false };
    const cost = amount * 1.0;
    const frac = Math.min(1, this.mana / Math.max(1, cost));
    this.mana = Math.max(0, this.mana - cost);
    this.shieldFlash = 1;
    sound.playSparkle(0.6);
    if (frac < 1) {
      this.shieldOn = false; // broke
      sound.playBeep(220);
    }
    const k = 1 - 0.75 * frac;
    const scaled = knock ? { x: knock.x * k, y: knock.y * k, z: knock.z * k } : knock;
    return { amount: amount * (1 - 0.85 * frac), knock: scaled, blocked: frac > 0.5 };
  }

  get chargeLevel() {
    if (!this.charging) return 0;
    return THREE.MathUtils.clamp((this.chargeHeld - TAP_TIME) / (CHARGE_FULL - TAP_TIME), 0, 1);
  }

  setActive(v) {
    this.active = v;
    if (!v) this.cancel();
    this.orb.visible = v;
  }

  select(i) {
    if (i < 0 || i >= SPELLS.length) return;
    if (i !== this.current) this.cancel();
    this.current = i;
    this.orbHaloMat.color.setHex(SPELLS[i].hex);
  }

  refill() {
    this.mana = this.maxMana;
  }

  cancel() {
    this.charging = false;
    this.chargeHeld = 0;
  }

  // Cast button pressed: start charging (the spell itself goes off on release)
  press() {
    if (!this.active || this.player.isDead || this.charging) return false;
    const s = this.spell;
    if (this.cooldowns[this.current] > 0) return false;
    if (this.mana < this.costOf(s)) {
      this._fizzle();
      return false;
    }
    this.charging = true;
    this.chargeHeld = 0;
    this.chargeTickTimer = 0;
    this.fullChargeAnnounced = false;
    return true;
  }

  release(camera) {
    if (!this.charging) return;
    const s = this.spell;
    let level = this.chargeLevel;
    this.charging = false;
    this.chargeHeld = 0;
    // a charge the mana cannot pay for shrinks to what it can
    const base = this.costOf(s);
    level = Math.max(0, Math.min(level, this.mana / base - 1));
    if (this.mana < base) {
      this._fizzle();
      return;
    }
    this.mana -= base * (1 + level);
    this.cooldowns[this.current] = s.cooldown;
    const T = TIERS[this.tier];
    this.power = T.power;
    this.size = T.size;
    const aim = this._aim(camera);
    this[`_cast_${s.id}`](aim, level, camera);
    if (this.onCast) this.onCast(s.id, level);
  }

  _fizzle() {
    this.fizzleTimer = 0.5;
    sound.playBeep(260);
  }

  _castOrigin() {
    this.player.mesh.updateMatrixWorld(true);
    return this.orb.getWorldPosition(new THREE.Vector3());
  }

  _targets() {
    return [...this.boss.hitMeshes, ...this.extraTargets, ...this.gameWorld.grappleTargets];
  }

  // what the crosshair points at: first boss part / scenery along the camera ray, else the ground, else 70 m out
  _aim(camera, range = 160) {
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    this.raycaster.far = range;
    const ray = this.raycaster.ray;
    const hit = this.raycaster.intersectObjects(this._targets(), false).find((h) => h.distance > 2.5);
    let point = null;
    let obj = null;
    if (hit) {
      point = hit.point.clone();
      obj = hit.object;
    } else if (ray.direction.y < -0.02) {
      const t = -ray.origin.y / ray.direction.y;
      if (t < range) point = ray.at(t, new THREE.Vector3());
    }
    if (!point) point = ray.at(70, new THREE.Vector3());
    const origin = this._castOrigin();
    const dir = point.clone().sub(origin).normalize();
    return { origin, dir, point, obj, camDir: ray.direction.clone(), camPos: ray.origin.clone() };
  }

  // boss parts for homing stars: the part under the crosshair first (even the nape when aimed at directly), then
  // the other parts closest to the crosshair. The nape is never picked automatically: it still needs a real aim.
  _homingTargets(aim, count) {
    const out = [];
    if (aim.obj && (aim.obj.userData.isBoss || this.extraTargets.includes(aim.obj))) out.push(aim.obj);
    const cands = [];
    for (const obj of [...this.boss.hitMeshes, ...this.extraTargets]) {
      if (obj.userData.bossPart === 'nape' || out.includes(obj)) continue;
      obj.getWorldPosition(_v);
      const to = _v.sub(aim.camPos);
      const d = to.length();
      if (d > 140) continue;
      const cos = to.divideScalar(d).dot(aim.camDir);
      if (cos < 0.85) continue;
      cands.push({ obj, score: 1 - cos });
    }
    cands.sort((a, b) => a.score - b.score);
    for (const c of cands) out.push(c.obj);
    if (out.length === 0) return [];
    const res = [];
    for (let i = 0; i < count; i++) {
      // extra stars spread over the other parts instead of stacking on the nape
      const t = out[i % out.length];
      res.push(i > 0 && t.userData.bossPart === 'nape' && out.length > 1 ? out[1 + ((i - 1) % (out.length - 1))] : t);
    }
    return res;
  }

  _closestBossPart(pos, maxDist) {
    let best = null;
    let bestD = Infinity;
    for (const kp of this.boss.kinematicParts) {
      _w.set(kp.body.position.x, kp.body.position.y, kp.body.position.z);
      const rad = kp.body.shapes[0].radius || kp.body.shapes[0].radiusTop || 2.0;
      const d = pos.distanceTo(_w) - rad;
      if (d < maxDist && d < bestD) {
        bestD = d;
        best = { part: kp.mesh.userData.bossPart, point: _w.clone() };
      }
    }
    return best;
  }

  _damage(part, point, amount, stagger, label) {
    const res = this.boss.takeDamage(Math.round(amount), part, point, stagger);
    this.onDamagePopup(point, res.finalDamage, res.isCrit, res.label || label);
    this.onCameraShake(res.isCrit ? 0.5 : 0.16);
    if (res.isCrit && this.onImpact) this.onImpact(0.75);
    return res;
  }

  _spark(pos, color, size, vel, life, gravity = 0, grow = 0, tex = null) {
    const mat = new THREE.SpriteMaterial({
      map: tex || this.vfx.glowTex,
      color,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.scale.setScalar(size);
    this.scene.add(sprite);
    // VFXSystem.update fades, moves and removes these
    this.vfx.particles.push({ mesh: sprite, vel, life, maxLife: life, gravity, grow, baseOpacity: 0.95 });
  }

  _burst(pos, color, count, speed, size = 0.5, life = 0.5, tex = null) {
    for (let i = 0; i < count; i++) {
      const vel = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5)
        .normalize()
        .multiplyScalar(speed * (0.4 + Math.random() * 0.6));
      this._spark(pos, i % 3 === 0 ? 0xffffff : color, size * (0.6 + Math.random() * 0.8), vel, life * (0.6 + Math.random() * 0.6), 2, -0.4, tex);
    }
  }

  // ---------------- ✨ 星光飛彈 ----------------
  _cast_star(aim, level) {
    const count = 1 + Math.round(level * 4) + this.tier;
    const targets = this._homingTargets(aim, count);
    const dmg = (count === 1 ? 170 : 140) * (1 + 0.25 * this.tier);
    sound.playSparkle(1 + level * 0.25);
    for (let i = 0; i < count; i++) {
      const dir = aim.dir.clone();
      if (count > 1) {
        // fan out first, then curve in on the targets
        const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
        const a = (i / (count - 1) - 0.5) * 1.6;
        dir.addScaledVector(side, Math.sin(a) * 0.9).add(new THREE.Vector3(0, 0.35 + Math.random() * 0.25, 0)).normalize();
      }
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.vfx.glowTex,
          color: 0xfff2b0,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sprite.scale.setScalar((1.1 + level * 0.3) * this.size);
      sprite.position.copy(aim.origin);
      this.scene.add(sprite);
      this.projectiles.push({
        kind: 'star',
        mesh: sprite,
        pos: aim.origin.clone(),
        vel: dir.multiplyScalar(count > 1 ? 30 : 52),
        speed: count > 1 ? 30 : 52,
        maxSpeed: 74,
        turn: count > 1 ? 4.5 : 6,
        target: targets[i] || null,
        dmg,
        life: 3.2,
      });
    }
    this._burst(aim.origin, 0xffe27a, 8, 8, 0.4, 0.35);
  }

  // ---------------- 🔥 火球術 ----------------
  _cast_fire(aim, level) {
    const r = (0.38 + level * 0.5) * this.size;
    const group = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(r, 14, 10),
      new THREE.MeshBasicMaterial({ color: 0xffd36a })
    );
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.vfx.glowTex,
        color: 0xff6a22,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.scale.setScalar(r * 5.5);
    group.add(core, halo);
    group.position.copy(aim.origin);
    this.scene.add(group);
    sound.playFireCast(1 + level * 0.6);
    this.projectiles.push({
      kind: 'fire',
      mesh: group,
      pos: aim.origin.clone(),
      vel: aim.dir.clone().multiplyScalar(48 - level * 8),
      level,
      radius: r,
      power: this.power,
      size: this.size,
      life: 4,
    });
  }

  _explodeFire(p) {
    const pos = p.pos.clone();
    const scale = (1 + p.level * 0.9) * (p.size || 1);
    sound.playExplosion(0.9 + p.level * 0.6);
    this.vfx.spawnExplosion(pos, 0xff6a2a, 1.05 * scale);
    this.gameWorld.applyExplosionImpulse(pos, 9 * scale, 26 * scale);
    this.onCameraShake(0.35 + p.level * 0.35);
    if (this.onImpact) this.onImpact(0.45 + p.level * 0.4);
    const hit = this._closestBossPart(pos, (5 + p.level * 5) * (p.size || 1));
    if (hit) this._damage(hit.part, pos, (300 + p.level * 460) * (p.power || 1), 1.6 + p.level * 1.3, p.level > 0.95 ? '巨型火球!' : '火球術!');
    if (this.onSpellImpact) this.onSpellImpact('fire', pos, null);
  }

  // ---------------- ⚡ 落雷召喚 ----------------
  _cast_thunder(aim, level) {
    const n = 1 + Math.round(level * 2) + this.tier;
    const side = new THREE.Vector3().crossVectors(aim.camDir, new THREE.Vector3(0, 1, 0)).normalize();
    for (let i = 0; i < n; i++) {
      const pt = aim.point.clone();
      if (i > 0) pt.addScaledVector(side, (i % 2 ? -1 : 1) * 4.2 * Math.ceil(i / 2));
      // telegraph: a magic circle that tightens until the bolt lands
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.6, 2.1, 40),
        new THREE.MeshBasicMaterial({
          color: 0xa8dcff,
          transparent: true,
          opacity: 0.85,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      ring.position.copy(pt).add(new THREE.Vector3(0, 0.12, 0));
      ring.rotation.x = -Math.PI / 2;
      this.scene.add(ring);
      const delay = 0.32 + i * 0.24;
      this.strikes.push({ pos: pt, delay, maxDelay: delay, ring, dmg: (n === 1 ? 380 : 330) * (1 + 0.25 * this.tier), obj: i === 0 ? aim.obj : null });
    }
    sound.playSparkle(0.75);
    this._burst(aim.origin, 0xa8dcff, 10, 7, 0.4, 0.35);
  }

  _landStrike(s) {
    const top = s.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 6, 46, (Math.random() - 0.5) * 6));
    const pts = [];
    const segs = 12;
    for (let k = 0; k <= segs; k++) {
      const t = k / segs;
      const p = top.clone().lerp(s.pos, t);
      if (k > 0 && k < segs) {
        p.x += (Math.random() - 0.5) * 2.6;
        p.z += (Math.random() - 0.5) * 2.6;
      }
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1);
    for (const [rad, color] of [[0.42, 0x6cc6ff], [0.16, 0xffffff]]) {
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 48, rad, 5, false),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      this.scene.add(mesh);
      this.bolts.push({ mesh, life: 0.32, maxLife: 0.32 });
    }
    this.vfx.spawnLightningBurst(s.pos, 0xbfe8ff, 6, 6);
    this.vfx.spawnFlashLight(s.pos.clone().add(new THREE.Vector3(0, 3, 0)), 0xbfe6ff, 140, 60, 0.3);
    this.vfx.spawnShockwave(s.pos.clone().setY(Math.max(0.2, s.pos.y)), 0xa8dcff, 9);
    sound.playThunder();
    this.onCameraShake(0.45);
    this.gameWorld.applyExplosionImpulse(s.pos, 7, 16);

    let part = null;
    if (s.obj && s.obj.userData.isBoss && s.obj.parent) part = s.obj.userData.bossPart;
    if (!part) {
      const hit = this._closestBossPart(s.pos, 6);
      if (hit) part = hit.part;
    }
    if (part) this._damage(part, s.pos.clone(), s.dmg, 2.6, '落雷!');
    if (this.onSpellImpact) this.onSpellImpact('thunder', s.pos.clone(), s.obj || null);
  }

  // ---------------- 🌪️ 疾風之翼 ----------------
  _cast_wind(aim, level) {
    const p = this.player;
    const pos = p.getPosition();
    p.releaseHook(0);
    p.releaseHook(1);
    const v = p.body.velocity;
    if (level < 0.5) {
      const dir = aim.camDir.clone();
      if (p.isGrounded && dir.y < 0.15) dir.y = 0.15;
      dir.normalize();
      const sp = 31 * (1 + 0.12 * this.tier);
      v.set(v.x * 0.25 + dir.x * sp, v.y * 0.25 + dir.y * sp, v.z * 0.25 + dir.z * sp);
      p.invulnTimer = Math.max(p.invulnTimer, 0.3);
      sound.playWhoosh(false);
      for (let i = 0; i < 14; i++) {
        const back = dir.clone().multiplyScalar(-6 - Math.random() * 8).add(
          new THREE.Vector3((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4)
        );
        this._spark(pos, 0x8ff5cf, 0.7 + Math.random() * 0.6, back, 0.4, 0, 1.2);
      }
      return;
    }
    // charged: tornado updraft
    const flat = new THREE.Vector3(aim.camDir.x, 0, aim.camDir.z).normalize();
    v.set(flat.x * 7, (24 + level * 12) * (1 + 0.12 * this.tier), flat.z * 7);
    p.isGrounded = false;
    p.invulnTimer = Math.max(p.invulnTimer, 0.5);
    sound.playWhoosh(true);
    this.vfx.spawnShockwave(pos.clone().setY(0.3), 0x8ff5cf, 12);
    this.gameWorld.applyExplosionImpulse(pos, 10, 20);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 8;
      const r = 0.8 + (i / 36) * 2.4;
      const start = pos.clone().add(new THREE.Vector3(Math.cos(a) * r, -0.6, Math.sin(a) * r));
      const vel = new THREE.Vector3(-Math.sin(a) * 6, 12 + Math.random() * 10, Math.cos(a) * 6);
      this._spark(start, i % 4 === 0 ? 0xffffff : 0x8ff5cf, 0.7 + Math.random() * 0.6, vel, 0.7, -4, 0.8);
    }
    const hit = this._closestBossPart(pos, 9);
    if (hit) this._damage(hit.part, pos.clone().add(new THREE.Vector3(0, 1, 0)), (160 + level * 140) * this.power, 2.0, '龍捲氣流!');
  }

  // ---------------- 🌸 花之癒 ----------------
  _cast_bloom(aim, level) {
    const p = this.player;
    const pos = p.getPosition();
    p.hp = Math.min(p.maxHp, p.hp + 15 * this.power);
    if (level > 0.5) {
      this.heals.push({ rate: (30 * level * this.power) / 4, time: 4 });
      p.gas = p.maxGas;
    }
    sound.playHeal();
    this.vfx.spawnShockwave(pos.clone().setY(0.25), 0xff9fd6, 7 + level * 4);
    const n = 22 + Math.round(level * 26);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.random() * (1.6 + level * 1.6);
      const start = pos.clone().add(new THREE.Vector3(Math.cos(a) * r, -0.5 + Math.random(), Math.sin(a) * r));
      const vel = new THREE.Vector3(Math.cos(a) * 0.6, 2.5 + Math.random() * 3.5, Math.sin(a) * 0.6);
      this._spark(start, i % 3 === 0 ? 0xffffff : 0xffa6dc, 0.5 + Math.random() * 0.5, vel, 1.1 + Math.random() * 0.6, -1.5, 0.1, petalTex);
    }
  }

  // ---------------- per-frame ----------------
  update(dt, camera) {
    this.time += dt;
    if (this.fizzleTimer > 0) this.fizzleTimer -= dt;
    for (let i = 0; i < this.cooldowns.length; i++) {
      if (this.cooldowns[i] > 0) this.cooldowns[i] = Math.max(0, this.cooldowns[i] - dt);
    }
    const p = this.player;
    if (p.isDead) this.cancel();
    // shield: drains mana while raised, needs a little to go up
    const wantShield = this.shieldHeld && !p.isDead;
    if (wantShield && !this.shieldOn && this.mana > 6) this.shieldOn = true;
    if (!wantShield) this.shieldOn = false;
    if (this.shieldOn) {
      this.mana -= 7 * dt;
      if (this.mana <= 0) {
        this.mana = 0;
        this.shieldOn = false;
        sound.playBeep(220);
      }
    }
    const sm = this.shieldMat.uniforms;
    sm.uTime.value = this.time;
    sm.uAlpha.value += ((this.shieldOn ? 1 : 0) - sm.uAlpha.value) * Math.min(1, dt * 12);
    this.shieldFlash = Math.max(0, this.shieldFlash - dt * 3);
    sm.uFlash.value = this.shieldFlash;
    this.shield.visible = sm.uAlpha.value > 0.02 || this.shieldFlash > 0.02;
    if (this.shield.visible) this.shield.position.copy(p.getPosition());

    if (!this.charging && !this.shieldOn) {
      this.mana = Math.min(this.maxMana, this.mana + (p.isGrounded ? 9 : 5) * dt);
    }

    // heal over time
    for (let i = this.heals.length - 1; i >= 0; i--) {
      const h = this.heals[i];
      const step = Math.min(dt, h.time);
      h.time -= step;
      if (!p.isDead) p.hp = Math.min(p.maxHp, p.hp + h.rate * step);
      if (Math.random() < 0.35) {
        const pos = p.getPosition().add(new THREE.Vector3((Math.random() - 0.5) * 1.4, -0.6, (Math.random() - 0.5) * 1.4));
        this._spark(pos, 0xffa6dc, 0.45, new THREE.Vector3(0, 3, 0), 0.8, 0, 0, petalTex);
      }
      if (h.time <= 0) this.heals.splice(i, 1);
    }

    // orb + charge visuals
    if (this.orb.visible) {
      const lvl = this.chargeLevel;
      const pulse = 1 + Math.sin(this.time * 6) * 0.06;
      this.orbHalo.scale.setScalar((0.85 + lvl * 1.4) * pulse * TIERS[this.tier].size);
      this.orb.children[0].scale.setScalar(1 + lvl * 0.9);
      this.orbMotes.forEach((m, k) => {
        const a = this.time * (3 + lvl * 6) + (k * Math.PI * 2) / 3;
        const r = 0.28 + lvl * 0.25;
        m.position.set(Math.cos(a) * r, Math.sin(a * 0.7) * 0.12, Math.sin(a) * r);
      });
      if (this.charging) {
        this.chargeHeld += dt;
        const origin = this._castOrigin();
        if (Math.random() < 0.6) {
          const off = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(1.4);
          this._spark(origin.clone().add(off), this.spell.hex, 0.35, off.multiplyScalar(-2.6), 0.38);
        }
        this.chargeTickTimer -= dt;
        if (this.chargeTickTimer <= 0 && lvl > 0) {
          this.chargeTickTimer = 0.12;
          if (lvl < 1) sound.playChargeTick(lvl);
        }
        if (lvl >= 1 && !this.fullChargeAnnounced) {
          this.fullChargeAnnounced = true;
          sound.playSparkle(1.3);
          this._burst(origin, this.spell.hex, 10, 4, 0.35, 0.3);
        }
      }
    }

    this._updateProjectiles(dt);

    for (let i = this.strikes.length - 1; i >= 0; i--) {
      const s = this.strikes[i];
      s.delay -= dt;
      const t = 1 - Math.max(0, s.delay) / s.maxDelay;
      s.ring.scale.setScalar(1.6 - t * 0.9);
      s.ring.rotation.z += dt * 4;
      if (s.delay <= 0) {
        this.scene.remove(s.ring);
        s.ring.geometry.dispose();
        s.ring.material.dispose();
        this._landStrike(s);
        this.strikes.splice(i, 1);
      }
    }

    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.life -= dt;
      if (b.life <= 0) {
        this.scene.remove(b.mesh);
        b.mesh.geometry.dispose();
        b.mesh.material.dispose();
        this.bolts.splice(i, 1);
        continue;
      }
      b.mesh.material.opacity = (b.life / b.maxLife) * (Math.random() > 0.3 ? 1 : 0.35);
    }
  }

  _updateProjectiles(dt) {
    if (!this.projectiles.length) return;
    const targets = this._targets();
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.kind === 'star' && p.target) {
        p.target.getWorldPosition(_v);
        const desired = _v.sub(p.pos).normalize();
        const cur = p.vel.clone().normalize().lerp(desired, Math.min(1, p.turn * dt)).normalize();
        p.speed = Math.min(p.maxSpeed, p.speed + 70 * dt);
        p.vel.copy(cur).multiplyScalar(p.speed);
      } else if (p.kind === 'fire') {
        p.vel.y -= 4 * dt;
      }

      const step = p.vel.clone().multiplyScalar(dt);
      const len = step.length();
      let hit = null;
      if (len > 1e-4) {
        this.raycaster.set(p.pos, step.clone().divideScalar(len));
        this.raycaster.far = len + (p.kind === 'fire' ? p.radius : 0.3);
        hit = this.raycaster.intersectObjects(targets, false)[0] || null;
      }
      // stars also pop when they reach their part's centre (thin hit boxes can be threaded past)
      if (!hit && p.kind === 'star' && p.target) {
        p.target.getWorldPosition(_v);
        if (_v.distanceTo(p.pos) < 1.4) hit = { object: p.target, point: p.pos.clone() };
      }

      const grounded = p.pos.y + step.y <= 0.25;
      if (hit || grounded || p.life <= 0) {
        if (hit) p.pos.copy(hit.point);
        else p.pos.add(step);
        if (p.kind === 'star') {
          if (hit && hit.object.userData.isBoss) {
            this._damage(hit.object.userData.bossPart, p.pos.clone(), p.dmg, 1.2, '星光飛彈!');
          }
          if (this.onSpellImpact) this.onSpellImpact('star', p.pos.clone(), hit ? hit.object : null);
          this._burst(p.pos, 0xffe27a, 10, 9, 0.45, 0.35);
          sound.playSparkle(1.4);
        } else {
          this._explodeFire(p);
        }
        this.scene.remove(p.mesh);
        p.mesh.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) o.material.dispose();
        });
        this.projectiles.splice(i, 1);
        continue;
      }

      p.pos.add(step);
      p.mesh.position.copy(p.pos);
      if (p.kind === 'star') {
        if (Math.random() < 0.8) this._spark(p.pos, 0xffe9a0, 0.45, new THREE.Vector3(0, 0, 0), 0.32, 0, -0.6);
      } else if (Math.random() < 0.9) {
        const jitter = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(p.radius);
        this._spark(p.pos.clone().add(jitter), Math.random() < 0.5 ? 0xff8a30 : 0xffd36a, p.radius * 2.2, new THREE.Vector3(0, 1.5, 0), 0.35, 0, 1.0);
      }
    }
  }
}
