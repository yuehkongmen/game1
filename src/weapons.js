import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { sound } from './audio.js';
import { createParticleSprite } from './textures.js';
import { createAnimeMaterial, MotionRibbon } from './animeShader.js';
import { createWaferShield } from './captain.js';
import { MAGE_WEAPONS, MageArsenal } from './mage.js';

const MAX_FLASH_LIGHTS = 6;
const MAX_PARTICLES = 220;
const MAX_CEL_PUFFS = 64;
const MAX_SHOCKWAVES = 16;
const MAX_SLASHES = 8;
const MAX_LIGHTNINGS = 24;

const SLASH_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SLASH_FRAG = `
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform float uProgress;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    float arcFade = clamp(sin(vUv.x * 3.14159265), 0.0, 1.0);
    float n = noise(vec2(vUv.x * 16.0 - uProgress * 8.0, vUv.y * 6.0)) * 0.65
            + noise(vec2(vUv.x * 32.0, vUv.y * 12.0)) * 0.35;

    float radial = abs(vUv.y - 0.58) * 2.0 + (n - 0.5) * 0.45;
    if (radial > 0.92 || arcFade < 0.002) discard;

    // Ukiyo-e layers: white foam/flame crest + elemental wave + dark sumi-e ink outline!
    vec3 col = mix(uSecondary, uPrimary, smoothstep(0.75, 0.2, radial));
    float whiteCrest = smoothstep(0.28, 0.04, radial) + smoothstep(0.78, 0.90, radial) * 0.9;
    col = mix(col, vec3(1.0, 0.99, 0.94), clamp(whiteCrest, 0.0, 1.0));
    float inkBorder = smoothstep(0.84, 0.92, radial);
    col = mix(col, vec3(0.05, 0.04, 0.09), inkBorder * 0.9);

    float alpha = pow(max(arcFade, 0.0001), 0.55) * smoothstep(0.0, 0.03, arcFade) * (1.0 - uProgress);
    gl_FragColor = vec4(col, alpha);
  }
`;

export class VFXSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.celPuffs = [];
    this.shockwaves = [];
    this.slashes = [];
    this.lightnings = [];
    this.flashLights = [];

    this.glowTex = createParticleSprite('glow');
    this.smokeTex = createParticleSprite('smoke');
    this.ringGeo = new THREE.RingGeometry(0.62, 1.0, 36);
    this.puffGeo = new THREE.IcosahedronGeometry(1, 2);
    this.slashGeo = new THREE.RingGeometry(1.3, 4.8, 44, 2, -Math.PI * 0.85, Math.PI * 1.7);

    // Moody ufotable twilight smoke materials (zero white washout!)
    this.smokePuffMat = createAnimeMaterial({
      color: 0x7c7a9c,
      shadowTint: 0x2c2a48,
      rimColor: 0xff8c48,
      coolRimColor: 0x8cc8ff,
      rimPower: 2.2,
      rimStrength: 0.78,
    });
    this.darkSmokeMat = createAnimeMaterial({
      color: 0x423d54,
      shadowTint: 0x181628,
      rimColor: 0xff6830,
      rimPower: 2.0,
      rimStrength: 0.92,
    });
    this.coreWarmMat = new THREE.MeshBasicMaterial({
      color: 0xffe89e,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.coreIceMat = new THREE.MeshBasicMaterial({
      color: 0xc2f8ff,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });

    // Fixed PointLight pool: added once so scene light count never changes (avoids shader recompilation stutter!)
    for (let i = 0; i < MAX_FLASH_LIGHTS; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 1, 1.5);
      scene.add(light);
      this.flashLights.push({ light, life: 0, maxLife: 1, baseIntensity: 0 });
    }

    // Pre-allocated sprite pool (recycled via .visible, zero runtime scene.add/remove or material.dispose)
    this._particlePool = [];
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      sprite.frustumCulled = false;
      scene.add(sprite);
      this._particlePool.push({
        mesh: sprite,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        gravity: 0,
        grow: 0,
        baseOpacity: 0.95,
        active: false,
      });
    }
    this._particleCursor = 0;

    // Pre-allocated cel-puff pool
    this._puffPool = [];
    for (let i = 0; i < MAX_CEL_PUFFS; i++) {
      const mesh = new THREE.Mesh(this.puffGeo, this.smokePuffMat);
      mesh.visible = false;
      scene.add(mesh);
      this._puffPool.push({
        mesh,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        gravity: 0,
        grow: 0,
        initSize: 1,
        active: false,
      });
    }
    this._puffCursor = 0;

    // Pre-allocated shockwave ring pool
    this._shockwavePool = [];
    for (let i = 0; i < MAX_SHOCKWAVES; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffaa33,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      const mesh = new THREE.Mesh(this.ringGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.renderOrder = 4;
      mesh.visible = false;
      scene.add(mesh);
      this._shockwavePool.push({ mesh, life: 0, maxLife: 0.52, maxRadius: 18, active: false });
    }
    this._shockwaveCursor = 0;

    // Pre-allocated ufotable slash-arc pool (pre-compiled shader, zero per-swing compile hitch!)
    this._slashPool = [];
    for (let i = 0; i < MAX_SLASHES; i++) {
      const mat = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        uniforms: {
          uPrimary: { value: new THREE.Color(0x2ec8ff) },
          uSecondary: { value: new THREE.Color(0x0e4cb5) },
          uProgress: { value: 0.0 },
        },
        vertexShader: SLASH_VERT,
        fragmentShader: SLASH_FRAG,
      });
      const mesh = new THREE.Mesh(this.slashGeo, mat);
      mesh.rotation.order = 'YXZ';
      mesh.renderOrder = 6;
      mesh.visible = false;
      scene.add(mesh);
      this._slashPool.push({ mesh, life: 0, maxLife: 0.30, active: false });
    }
    this._slashCursor = 0;
  }

  _spawnSprite(pos, color, size, vel, life, gravity, grow, additive = true) {
    let slot = null;
    for (let k = 0; k < MAX_PARTICLES; k++) {
      const idx = (this._particleCursor + k) % MAX_PARTICLES;
      if (!this._particlePool[idx].active) {
        slot = this._particlePool[idx];
        this._particleCursor = (idx + 1) % MAX_PARTICLES;
        break;
      }
    }
    if (!slot) {
      slot = this._particlePool[this._particleCursor];
      this._particleCursor = (this._particleCursor + 1) % MAX_PARTICLES;
    } else {
      this.particles.push(slot);
    }

    const mat = slot.mesh.material;
    const wantMap = additive ? this.glowTex : this.smokeTex;
    const wantBlend = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    if (mat.map !== wantMap) {
      mat.map = wantMap;
      mat.needsUpdate = true;
    }
    if (mat.blending !== wantBlend) {
      mat.blending = wantBlend;
      mat.needsUpdate = true;
    }
    mat.color.setHex(color);
    mat.opacity = additive ? 0.95 : 0.48;

    slot.mesh.position.copy(pos);
    slot.mesh.scale.setScalar(size);
    slot.mesh.visible = true;
    slot.vel.copy(vel);
    slot.life = life;
    slot.maxLife = life;
    slot.gravity = gravity;
    slot.grow = grow;
    slot.baseOpacity = additive ? 0.95 : 0.45;
    slot.active = true;
  }

  _spawnCelPuff(pos, mat, initSize, vel, life, gravity, grow) {
    let slot = null;
    for (let k = 0; k < MAX_CEL_PUFFS; k++) {
      const idx = (this._puffCursor + k) % MAX_CEL_PUFFS;
      if (!this._puffPool[idx].active) {
        slot = this._puffPool[idx];
        this._puffCursor = (idx + 1) % MAX_CEL_PUFFS;
        break;
      }
    }
    if (!slot) {
      slot = this._puffPool[this._puffCursor];
      this._puffCursor = (this._puffCursor + 1) % MAX_CEL_PUFFS;
    } else {
      this.celPuffs.push(slot);
    }

    slot.mesh.material = mat;
    slot.mesh.position.copy(pos);
    slot.mesh.scale.setScalar(initSize);
    slot.mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    slot.mesh.visible = true;
    slot.vel.copy(vel);
    slot.life = life;
    slot.maxLife = life;
    slot.gravity = gravity;
    slot.grow = grow;
    slot.initSize = initSize;
    slot.active = true;
  }

  // 3D Jagged Zenitsu / Thunder-Breathing Lightning Arcs!
  spawnLightningBurst(center, color = 0xffe455, boltCount = 5, radius = 6.5) {
    for (let b = 0; b < boltCount; b++) {
      if (this.lightnings.length >= MAX_LIGHTNINGS) {
        const old = this.lightnings.shift();
        this.scene.remove(old.mesh);
        old.mesh.geometry.dispose();
        old.mesh.material.dispose();
      }
      const pts = [center.clone()];
      const dir = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.25) * 2,
        (Math.random() - 0.5) * 2
      ).normalize();

      const segs = 6;
      for (let s = 1; s <= segs; s++) {
        const p = center.clone().addScaledVector(dir, (s / segs) * radius);
        p.x += (Math.random() - 0.5) * 2.1;
        p.y += (Math.random() - 0.5) * 2.1;
        p.z += (Math.random() - 0.5) * 2.1;
        pts.push(p);
      }

      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, 10, 0.085, 4, false);
      const mat = new THREE.MeshBasicMaterial({
        color: b % 2 === 0 ? color : 0x7ef6ff,
        transparent: true,
        opacity: 1.0,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      this.scene.add(mesh);
      this.lightnings.push({ mesh, life: 0.22 + Math.random() * 0.12, maxLife: 0.32 });
    }
  }

  spawnFlashLight(pos, color = 0xff8833, intensity = 65, distance = 38, duration = 0.35) {
    let best = this.flashLights[0];
    for (let i = 0; i < this.flashLights.length; i++) {
      const fl = this.flashLights[i];
      if (fl.life <= 0) {
        best = fl;
        break;
      }
      if (fl.light.intensity < best.light.intensity) best = fl;
    }
    best.light.color.setHex(color);
    best.light.intensity = intensity;
    best.light.distance = distance;
    best.light.position.copy(pos);
    best.life = duration;
    best.maxLife = duration;
    best.baseIntensity = intensity;
  }

  spawnHitBurst(pos, color = 0xffdf55, count = 18, flash = true) {
    for (let i = 0; i < count; i++) {
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 28,
        Math.random() * 18 + 3,
        (Math.random() - 0.5) * 28
      );
      this._spawnSprite(
        pos,
        i % 3 === 0 ? 0xffffff : color,
        0.55 + Math.random() * 1.0,
        vel,
        0.38 + Math.random() * 0.32,
        24,
        -0.8,
        true
      );
    }
    if (flash) this.spawnFlashLight(pos, color, 32, 18, 0.16);
  }

  spawnExplosion(pos, color = 0xff6622, scale = 1.0) {
    this.spawnFlashLight(pos, color, 95 * scale, 52 * scale, 0.45);

    const coreMat = color === 0x55e2ff || color === 0x9ff4ff ? this.coreIceMat : this.coreWarmMat;
    this._spawnCelPuff(pos, coreMat, 1.0 * scale, new THREE.Vector3(0, 1.2, 0), 0.22, 0, 7.5 * scale);

    const puffCount = Math.round(7 * scale);
    for (let i = 0; i < puffCount; i++) {
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 18 * scale,
        (Math.random() * 12 + 3) * scale,
        (Math.random() - 0.5) * 18 * scale
      );
      const isDark = i % 2 === 0 && color !== 0x55e2ff && color !== 0x9ff4ff;
      this._spawnCelPuff(
        pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2)),
        isDark ? this.darkSmokeMat : this.smokePuffMat,
        (0.85 + Math.random() * 0.95) * scale,
        vel,
        0.62 + Math.random() * 0.5,
        -3.5,
        2.4 * scale
      );
    }

    const sparkCount = Math.round(20 * scale);
    for (let i = 0; i < sparkCount; i++) {
      const c = i % 3 === 0 ? 0xffffff : color;
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 38 * scale,
        (Math.random() * 22 + 5) * scale,
        (Math.random() - 0.5) * 38 * scale
      );
      this._spawnSprite(
        pos,
        c,
        (1.1 + Math.random() * 1.6) * scale,
        vel,
        0.42 + Math.random() * 0.4,
        16,
        1.6 * scale,
        true
      );
    }

    // Crackling lightning arcs on explosions!
    this.spawnLightningBurst(pos, color === 0x55e2ff || color === 0x9ff4ff ? 0x7ef8ff : 0xffdd55, 5, 8.5 * scale);
    this.spawnShockwave(pos, color, 16 * scale);
    this.spawnShockwave(pos.clone().add(new THREE.Vector3(0, 0.35, 0)), 0xffffff, 11 * scale);
  }

  spawnSteam(pos, scale = 1.0) {
    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 3.0,
      3.8 + Math.random() * 4.0,
      (Math.random() - 0.5) * 3.0
    );
    this._spawnSprite(pos, 0xb4c2e8, 1.15 * scale, vel, 0.62, -2.5, 2.5 * scale, false);
  }

  spawnGasPuff(pos, velDir) {
    const vel = velDir.clone().multiplyScalar(-6).add(
      new THREE.Vector3((Math.random() - 0.5) * 2.0, (Math.random() - 0.5) * 2.0, (Math.random() - 0.5) * 2.0)
    );
    this._spawnSprite(pos, 0xb8eeff, 0.72, vel, 0.24, -1, 2.0, true);
  }

  spawnShockwave(pos, color = 0xffaa33, maxRadius = 18) {
    let slot = null;
    for (let k = 0; k < MAX_SHOCKWAVES; k++) {
      const idx = (this._shockwaveCursor + k) % MAX_SHOCKWAVES;
      if (!this._shockwavePool[idx].active) {
        slot = this._shockwavePool[idx];
        this._shockwaveCursor = (idx + 1) % MAX_SHOCKWAVES;
        break;
      }
    }
    if (!slot) {
      slot = this._shockwavePool[this._shockwaveCursor];
      this._shockwaveCursor = (this._shockwaveCursor + 1) % MAX_SHOCKWAVES;
    } else {
      this.shockwaves.push(slot);
    }

    slot.mesh.material.color.setHex(color);
    slot.mesh.material.opacity = 0.92;
    slot.mesh.position.set(pos.x, Math.max(pos.y, 0.14), pos.z);
    slot.mesh.scale.setScalar(1);
    slot.mesh.visible = true;
    slot.life = 0.52;
    slot.maxLife = 0.52;
    slot.maxRadius = maxRadius;
    slot.active = true;
  }

  // ufotable Ukiyo-e Water-Wheel / Hinokami Sun-Halo Breathing Sword Slash Shader!!
  spawnSlashArc(pos, yaw, pitch, isCrit = false) {
    let slot = null;
    for (let k = 0; k < MAX_SLASHES; k++) {
      const idx = (this._slashCursor + k) % MAX_SLASHES;
      if (!this._slashPool[idx].active) {
        slot = this._slashPool[idx];
        this._slashCursor = (idx + 1) % MAX_SLASHES;
        break;
      }
    }
    if (!slot) {
      slot = this._slashPool[this._slashCursor];
      this._slashCursor = (this._slashCursor + 1) % MAX_SLASHES;
    } else {
      this.slashes.push(slot);
    }

    const mesh = slot.mesh;
    const u = mesh.material.uniforms;
    u.uPrimary.value.setHex(isCrit ? 0xff9918 : 0x2ec8ff);
    u.uSecondary.value.setHex(isCrit ? 0xd81828 : 0x0e4cb5);
    u.uProgress.value = 0.0;
    mesh.position.copy(pos);
    mesh.scale.setScalar(1);
    mesh.rotation.y = yaw;
    mesh.rotation.x = Math.PI / 2 + pitch * 0.4 + (Math.random() - 0.5) * 0.5;
    mesh.rotation.z = Math.random() * Math.PI * 2;
    mesh.visible = true;
    slot.life = 0.30;
    slot.maxLife = 0.30;
    slot.active = true;
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        p.active = false;
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      const t = p.life / p.maxLife;
      p.mesh.material.opacity = t * p.baseOpacity;
      const nextScale = Math.max(0.08, p.mesh.scale.x + p.grow * dt);
      p.mesh.scale.setScalar(nextScale);
    }

    for (let i = this.celPuffs.length - 1; i >= 0; i--) {
      const cp = this.celPuffs[i];
      cp.life -= dt;
      if (cp.life <= 0) {
        cp.mesh.visible = false;
        cp.active = false;
        this.celPuffs.splice(i, 1);
        continue;
      }
      cp.vel.y -= cp.gravity * dt;
      cp.vel.multiplyScalar(Math.pow(0.25, dt));
      cp.mesh.position.addScaledVector(cp.vel, dt);
      cp.mesh.rotation.x += dt * 1.8;
      cp.mesh.rotation.y += dt * 1.4;
      const t = cp.life / cp.maxLife;
      const env = t > 0.35 ? 1.0 + (1.0 - t) * cp.grow : (t / 0.35) * (1.0 + 0.65 * cp.grow);
      cp.mesh.scale.setScalar(Math.max(0.05, cp.initSize * env));
    }

    for (let i = this.lightnings.length - 1; i >= 0; i--) {
      const lt = this.lightnings[i];
      lt.life -= dt;
      if (lt.life <= 0) {
        this.scene.remove(lt.mesh);
        lt.mesh.geometry.dispose();
        lt.mesh.material.dispose();
        this.lightnings.splice(i, 1);
        continue;
      }
      lt.mesh.material.opacity = (lt.life / lt.maxLife) * (Math.random() > 0.25 ? 1.0 : 0.2);
    }

    for (let i = 0; i < this.flashLights.length; i++) {
      const fl = this.flashLights[i];
      if (fl.life <= 0) continue;
      fl.life -= dt;
      if (fl.life <= 0) {
        fl.life = 0;
        fl.light.intensity = 0;
      } else {
        fl.light.intensity = fl.baseIntensity * (fl.life / fl.maxLife);
      }
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.life -= dt;
      if (s.life <= 0) {
        s.mesh.visible = false;
        s.active = false;
        this.shockwaves.splice(i, 1);
        continue;
      }
      const prog = 1 - s.life / s.maxLife;
      const r = 1 + prog * s.maxRadius;
      s.mesh.scale.set(r, r, r);
      s.mesh.material.opacity = (1 - prog) * 0.9;
    }

    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const sl = this.slashes[i];
      sl.life -= dt;
      if (sl.life <= 0) {
        sl.mesh.visible = false;
        sl.active = false;
        this.slashes.splice(i, 1);
        continue;
      }
      const prog = 1 - sl.life / sl.maxLife;
      sl.mesh.rotation.z += dt * 18;
      sl.mesh.scale.setScalar(1 + prog * 0.85);
      sl.mesh.material.uniforms.uProgress.value = prog;
    }
  }
}

export const WEAPONS = [
  {
    id: 0,
    type: 'blades',
    key: '1',
    name: '日輪雙刃',
    short: '呼吸法斬擊',
    desc: '水之呼吸／火之神神樂！速度越快傷害越高，後頸 4 倍爆擊',
    cooldown: 0.30,
    maxAmmo: Infinity,
    reloadTime: 0,
    color: '#52e5ff',
  },
  {
    id: 1,
    type: 'spear',
    key: '2',
    name: '霹靂雷槍',
    short: '雷之貫穿',
    desc: '纏繞雷電貫穿巨人身軀並轟雷引爆，高爆發破甲',
    cooldown: 0.42,
    maxAmmo: 6,
    reloadTime: 3.0,
    color: '#ffaa38',
  },
  {
    id: 2,
    type: 'cannon',
    key: '3',
    name: '煉獄炎砲',
    short: '炎之重砲',
    desc: '拋物線實體赤炎砲彈，震飛雜物並大幅累積失衡值',
    cooldown: 0.65,
    maxAmmo: 5,
    reloadTime: 3.4,
    color: '#ff6844',
  },
  {
    id: 3,
    type: 'cryo',
    key: '4',
    name: '霞冰爆陣',
    short: '冰霧封鎖',
    desc: '凍結減緩巨人行動 55% 並強制震暈失衡',
    cooldown: 0.95,
    maxAmmo: 3,
    reloadTime: 5.5,
    color: '#73d8ff',
  },
];

// 台積電隊長's slot 1: the throwable silicon-wafer shield (one shield: it has to come back before the next throw)
export const SHIELD_WEAPON = {
  id: 4,
  type: 'shield',
  key: '1',
  name: '台積電盾牌',
  short: '晶圓回旋盾',
  desc: '丟出晶圓盾牌，命中後自動彈射下一個部位再飛回手上；速度越快越痛，後頸照樣爆擊',
  cooldown: 0.22,
  maxAmmo: Infinity,
  reloadTime: 0,
  color: '#ff4655',
};

export const LOADOUTS = {
  scout: WEAPONS,
  captain: [SHIELD_WEAPON, ...WEAPONS.slice(1)],
  mage: MAGE_WEAPONS, // 發福莉蓮: 發福魔彈 + 佐爾特拉胖 (flight lives in player.js)
};

export class WeaponSystem {
  constructor(scene, physWorld, gameWorld, boss, vfx, onDamagePopup, onCameraShake, onWeaponSelect, onImpact, loadout = WEAPONS) {
    this.scene = scene;
    this.physWorld = physWorld;
    this.gameWorld = gameWorld;
    this.boss = boss;
    this.vfx = vfx;
    this.onDamagePopup = onDamagePopup;
    this.onCameraShake = onCameraShake;
    this.onWeaponSelect = onWeaponSelect;
    this.onImpact = onImpact;

    this.list = loadout; // weapon slots of the current hero
    this.currentWeapon = 0;
    this.cooldown = 0;
    this.ammo = this.list.map((w) => w.maxAmmo);
    this.reloadTimers = this.list.map(() => 0);

    this.projectiles = [];
    this.raycaster = new THREE.Raycaster();
    this.time = 0;
    this.shieldRibbon = null;
    this.lastShieldPos = new THREE.Vector3();
    this.spearShaftGeo = new THREE.CylinderGeometry(0.10, 0.13, 2.2, 8);
    this.spearShaftMat = new THREE.MeshStandardMaterial({ color: 0x3a404a, metalness: 0.7, roughness: 0.3 });
    this.spearTipGeo = new THREE.ConeGeometry(0.18, 0.55, 8);
    this.cannonGeo = new THREE.SphereGeometry(0.52, 14, 12);
    this.cannonMat = new THREE.MeshStandardMaterial({ color: 0xff5522, emissive: 0xff4400, emissiveIntensity: 2.0, roughness: 0.3 });
    this.cryoGeo = new THREE.OctahedronGeometry(0.48, 1);
    this.cryoMat = new THREE.MeshStandardMaterial({ color: 0x72ecff, emissive: 0x1cb8ff, emissiveIntensity: 2.2, roughness: 0.15 });
    this.mage = this.list.some((w) => w.type === 'bolt' || w.type === 'beam')
      ? new MageArsenal({ scene, gameWorld, boss, vfx, onDamagePopup, onCameraShake, onImpact })
      : null;
  }

  selectWeapon(index) {
    if (index >= 0 && index < this.list.length) {
      this.currentWeapon = index;
      if (this.onWeaponSelect) this.onWeaponSelect(index);
    }
  }

  refillAllAmmo() {
    for (let i = 0; i < this.list.length; i++) {
      this.ammo[i] = this.list[i].maxAmmo;
      this.reloadTimers[i] = 0;
    }
  }

  fire(player, camera) {
    this.fireWeapon(this.currentWeapon, player, camera);
  }

  // fire a given slot without switching to it (the mage's beam on right click / Q / E)
  fireWeapon(index, player, camera) {
    if (this.cooldown > 0) return;
    const w = this.list[index];
    if (!w) return;
    if (w.type === 'shield' && !player.shieldInHand) return; // still flying
    if (w.type === 'beam' && this.mage.channeling) return;

    if (w.maxAmmo !== Infinity && this.ammo[index] <= 0) {
      sound.playBeep(320);
      return;
    }

    this.cooldown = w.cooldown;
    if (w.maxAmmo !== Infinity) {
      this.ammo[index]--;
    }

    if (w.type === 'blades') {
      this._fireBlades(player, camera);
    } else if (w.type === 'spear') {
      this._fireThunderSpear(player, camera);
    } else if (w.type === 'cannon') {
      this._fireCannonball(player, camera);
    } else if (w.type === 'cryo') {
      this._fireCryoBomb(player, camera);
    } else if (w.type === 'shield') {
      this._fireShield(player, camera);
    } else if (w.type === 'bolt') {
      this.mage.fireBolt(player, camera);
    } else if (w.type === 'beam') {
      this.mage.startBeam(player, camera);
    }
  }

  // ---- 台積電盾牌: thrown wafer shield, ricochets between boss parts, then homes back to the captain ----
  _fireShield(player, camera) {
    const dir = this._getAimDirection(player, camera);
    const origin = player.getShieldAnchor().addScaledVector(dir, 0.9);
    const mesh = createWaferShield(0.46);
    mesh.scale.setScalar(1.3);
    mesh.position.copy(origin);
    this.scene.add(mesh);
    player.setShieldInHand(false);
    player.triggerThrowAnimation();
    sound.playBladeSlash(0.85);
    if (!this.shieldRibbon) {
      this.shieldRibbon = new MotionRibbon(this.scene, 22, 0.8, 0xff4655, 0.85);
      this.shieldRibbon.setColor(0xff4655, 0x24357a);
    }
    this.projectiles.push({
      type: 'shield',
      mesh,
      player,
      pos: origin.clone(),
      vel: dir.clone().multiplyScalar(76),
      phase: 'out',
      traveled: 0,
      maxDist: 64,
      ricochets: 2,
      hitObjects: new Set(),
      returnHits: new Set(),
      retSpeed: 55,
      spin: 0,
      life: 7,
      power: 1 + Math.min(1, player.getSpeed() / 34) * 0.9, // momentum bonus like the blades
    });
  }

  _shieldStrikeBoss(p, obj, point, scale = 1) {
    const part = obj.userData.bossPart;
    const res = this.boss.takeDamage(Math.round(200 * p.power * scale), part, point, 1.5);
    p.hitObjects.add(obj);
    sound.playHit(res.isCrit);
    this.vfx.spawnHitBurst(point, 0xff4655, 16);
    this.vfx.spawnHitBurst(point, 0xdfe9ff, 10);
    if (res.isCrit) {
      this.vfx.spawnLightningBurst(point, 0xff6a7a, 5, 6.5);
      if (this.onImpact) this.onImpact(0.9);
    }
    this.onDamagePopup(point, res.finalDamage, res.isCrit, res.label || '台積電盾擊!');
    this.onCameraShake(res.isCrit ? 0.6 : 0.26);
  }

  // nearest other boss part for a ricochet. Never the nape: the weak spot still has to be hit by a direct throw
  // from a flanking position, like the blades
  _shieldNextTarget(p, from) {
    let best = null, bestD = Infinity;
    const wp = new THREE.Vector3();
    for (const obj of this.boss.hitMeshes) {
      if (p.hitObjects.has(obj) || obj.userData.bossPart === 'nape') continue;
      obj.getWorldPosition(wp);
      const d = wp.distanceTo(from);
      if (d > 24 || d < 0.5) continue;
      if (d < bestD) { bestD = d; best = { obj, pos: wp.clone(), dist: d }; }
    }
    return best;
  }

  _updateShield(p, dt, allTargets, i) {
    p.spin += dt * 24;
    if (p.phase === 'out') {
      const step = p.vel.clone().multiplyScalar(dt);
      const len = step.length();
      this.raycaster.set(p.pos, step.clone().divideScalar(len));
      this.raycaster.far = len + 0.6;
      const h = this.raycaster.intersectObjects(allTargets, false).find((x) => !p.hitObjects.has(x.object));
      if (h) {
        p.pos.copy(h.point);
        if (h.object.userData.isBoss) {
          this._shieldStrikeBoss(p, h.object, h.point, p.bounced ? 0.6 : 1); // ricochets hit softer
          p.bounced = true;
          const next = p.ricochets > 0 ? this._shieldNextTarget(p, h.point) : null;
          if (next) {
            p.ricochets--;
            p.vel.copy(next.pos).sub(h.point).normalize().multiplyScalar(76);
            p.traveled = 0;
            p.maxDist = next.dist + 6;
          } else {
            p.phase = 'return';
          }
        } else {
          // clang off the scenery and come home
          sound.playBeep(2300);
          this.vfx.spawnHitBurst(h.point, 0xe8eeff, 10);
          this.gameWorld.applyExplosionImpulse(h.point, 4.5, 9);
          p.phase = 'return';
        }
      } else {
        p.pos.add(step);
        p.traveled += len;
        if (p.traveled > p.maxDist) p.phase = 'return';
        if (p.pos.y < 0.35) {
          p.pos.y = 0.35;
          sound.playBeep(2000);
          this.vfx.spawnHitBurst(p.pos, 0xe8eeff, 8);
          p.phase = 'return';
        }
      }
    } else {
      const target = p.player.getPosition().add(new THREE.Vector3(0, 0.9, 0));
      const to = target.sub(p.pos);
      const dist = to.length();
      p.retSpeed = Math.min(115, p.retSpeed + 90 * dt);
      if (dist < Math.max(1.5, p.retSpeed * dt) || p.life <= 0) {
        this.scene.remove(p.mesh);
        p.player.setShieldInHand(true);
        sound.playGrappleAttach();
        this.vfx.spawnHitBurst(p.player.getPosition().add(new THREE.Vector3(0, 0.9, 0)), 0xff4655, 6);
        this.projectiles.splice(i, 1);
        return;
      }
      p.pos.addScaledVector(to.divideScalar(dist), p.retSpeed * dt);
      // the returning shield clips boss parts it flies through (once each, reduced damage, never the nape)
      const near = this._findClosestBossPart(p.pos, 0.6);
      if (near && near.part !== 'nape' && !p.returnHits.has(near.part)) {
        p.returnHits.add(near.part);
        const obj = this.boss.hitMeshes.find((o) => o.userData.bossPart === near.part);
        if (obj) this._shieldStrikeBoss(p, obj, p.pos.clone(), 0.4);
      }
    }
    p.mesh.position.copy(p.pos);
    p.mesh.rotation.set(-Math.PI / 2 + 0.22, 0, p.spin); // frisbee: wafer face up, spinning
    const side = new THREE.Vector3().crossVectors(p.vel.lengthSq() > 0 && p.phase === 'out' ? p.vel : new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0));
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    this.shieldRibbon.pushPoint(p.pos, side.normalize(), true, this.time);
    this.lastShieldPos.copy(p.pos);
  }

  _getAimDirection(player, camera) {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    const allTargets = [...this.boss.hitMeshes, ...this.gameWorld.grappleTargets];
    const hits = this.raycaster.intersectObjects(allTargets, false);
    const origin = player.getPosition().add(new THREE.Vector3(0, 0.9, 0));
    if (hits.length > 0 && hits[0].distance > 3.5) {
      return hits[0].point.clone().sub(origin).normalize();
    }
    return dir;
  }

  _fireBlades(player, camera) {
    const pos = player.getPosition();
    const speed = player.getSpeed();
    const speedRatio = Math.min(1, speed / 34);
    sound.playBladeSlash(speedRatio);
    player.triggerSpinAnimation();

    const aimDir = new THREE.Vector3();
    camera.getWorldDirection(aimDir);
    const slashCenter = pos.clone().addScaledVector(aimDir, 2.8);

    let bestHit = null;
    let bestScore = Infinity;

    const napePos = this.boss.getNapeWorldPos();
    const napeDist = slashCenter.distanceTo(napePos);
    if (napeDist < 6.4) {
      bestHit = { part: 'nape', point: napePos.clone(), dist: napeDist };
    } else {
      for (const kp of this.boss.kinematicParts) {
        const partPos = new THREE.Vector3(kp.body.position.x, kp.body.position.y, kp.body.position.z);
        const shapeRadius = kp.body.shapes[0].radius || kp.body.shapes[0].radiusTop || 2.0;
        const reach = shapeRadius + 4.8 + speedRatio * 1.8;
        const dist = slashCenter.distanceTo(partPos);
        if (dist < reach) {
          const priority = kp.mesh.userData.bossPart === 'nape' ? dist * 0.3 : dist;
          if (priority < bestScore) {
            bestScore = priority;
            const hitPt = slashCenter.clone().lerp(partPos, 0.55);
            bestHit = { part: kp.mesh.userData.bossPart, point: hitPt, dist };
          }
        }
      }
    }

    if (bestHit) {
      const baseDmg = 135 + speed * 11.5;
      const res = this.boss.takeDamage(baseDmg, bestHit.part, bestHit.point, 1.35);
      this.vfx.spawnSlashArc(bestHit.point, player.yaw, player.pitch, res.isCrit);
      if (res.isCrit) {
        this.vfx.spawnSlashArc(bestHit.point.clone().add(new THREE.Vector3(0, 0.15, 0)), player.yaw + 0.5, -player.pitch, true);
        this.vfx.spawnLightningBurst(bestHit.point, 0xffd54a, 6, 7.5);
        if (this.onImpact) this.onImpact(1.0);
      }
      this.onDamagePopup(bestHit.point, res.finalDamage, res.isCrit, res.label);
      this.onCameraShake(res.isCrit ? 0.65 : 0.24);

      if (bestHit.part === 'nape' && !player.isGrounded) {
        player.body.velocity.y = Math.max(player.body.velocity.y, 11);
      }
    } else {
      this.vfx.spawnSlashArc(slashCenter, player.yaw, player.pitch, speedRatio > 0.65);
      this.gameWorld.applyExplosionImpulse(slashCenter, 6.5, 10);
    }
  }

  _fireThunderSpear(player, camera) {
    sound.playRocketLaunch();
    const origin = player.getPosition().add(new THREE.Vector3(0, 1.1, 0));
    const dir = this._getAimDirection(player, camera);
    origin.addScaledVector(dir, 1.4);

    const group = new THREE.Group();
    const shaft = new THREE.Mesh(this.spearShaftGeo, this.spearShaftMat);
    shaft.rotation.x = Math.PI / 2;
    group.add(shaft);

    const tip = new THREE.Mesh(this.spearTipGeo, new THREE.MeshStandardMaterial({ color: 0xffbb33, emissive: 0xff7700, emissiveIntensity: 2.4 }));
    tip.rotation.x = Math.PI / 2;
    tip.position.z = 1.25;
    group.add(tip);

    group.position.copy(origin);
    group.lookAt(origin.clone().add(dir));
    this.scene.add(group);

    this.projectiles.push({
      type: 'spear',
      mesh: group,
      tipMat: tip.material,
      pos: origin.clone(),
      vel: dir.clone().multiplyScalar(82),
      life: 4.5,
      stuck: false,
      stuckMesh: null,
      stuckLocalPos: null,
      stuckPart: null,
      fuseTimer: 0.95,
      beepAccum: 0,
    });
  }

  _fireCannonball(player, camera) {
    sound.playCannonFire();
    this.onCameraShake(0.28);
    const origin = player.getPosition().add(new THREE.Vector3(0, 1.2, 0));
    const dir = this._getAimDirection(player, camera);
    origin.addScaledVector(dir, 1.8);

    const r = 0.52;
    const mesh = new THREE.Mesh(this.cannonGeo, this.cannonMat);
    mesh.castShadow = true;
    mesh.position.copy(origin);
    this.scene.add(mesh);

    const body = new CANNON.Body({
      mass: 48,
      shape: new CANNON.Sphere(r),
      linearDamping: 0.02,
    });
    body.position.set(origin.x, origin.y, origin.z);
    const speed = 64;
    body.velocity.set(dir.x * speed, dir.y * speed + 4.5, dir.z * speed);
    this.physWorld.addBody(body);

    this.projectiles.push({
      type: 'cannon',
      mesh,
      body,
      life: 5.0,
      exploded: false,
    });
  }

  _fireCryoBomb(player, camera) {
    sound.playRocketLaunch();
    const origin = player.getPosition().add(new THREE.Vector3(0, 1.2, 0));
    const dir = this._getAimDirection(player, camera);
    origin.addScaledVector(dir, 1.5);

    const r = 0.48;
    const mesh = new THREE.Mesh(this.cryoGeo, this.cryoMat);
    mesh.position.copy(origin);
    this.scene.add(mesh);

    const body = new CANNON.Body({
      mass: 16,
      shape: new CANNON.Sphere(r),
      linearDamping: 0.04,
    });
    body.position.set(origin.x, origin.y, origin.z);
    const speed = 52;
    body.velocity.set(dir.x * speed, dir.y * speed + 6.5, dir.z * speed);
    this.physWorld.addBody(body);

    this.projectiles.push({
      type: 'cryo',
      mesh,
      body,
      life: 4.5,
      exploded: false,
    });
  }

  _detonateSpear(p) {
    const pos = p.mesh.position.clone();
    sound.playExplosion(1.25);
    this.vfx.spawnExplosion(pos, 0xffaa22, 1.45);
    this.vfx.spawnLightningBurst(pos, 0xffee55, 8, 12.0);
    this.gameWorld.applyExplosionImpulse(pos, 22, 32);
    this.onCameraShake(0.65);
    if (this.onImpact) this.onImpact(0.75);

    if (p.stuckPart) {
      const res = this.boss.takeDamage(620, p.stuckPart, pos, 1.6);
      this.onDamagePopup(pos, res.finalDamage, res.isCrit, res.label || '霹靂雷槍爆破!');
    } else {
      const hit = this._findClosestBossPart(pos, 9.5);
      if (hit) {
        const res = this.boss.takeDamage(460, hit.part, pos, 1.4);
        this.onDamagePopup(pos, res.finalDamage, res.isCrit, res.label || '雷槍波及!');
      }
    }
    this.scene.remove(p.mesh);
    if (p.tipMat) p.tipMat.dispose();
  }

  _findClosestBossPart(pos, maxDist) {
    let best = null;
    let bestD = Infinity;
    for (const kp of this.boss.kinematicParts) {
      const partPos = new THREE.Vector3(kp.body.position.x, kp.body.position.y, kp.body.position.z);
      const rad = kp.body.shapes[0].radius || kp.body.shapes[0].radiusTop || 2.0;
      const d = pos.distanceTo(partPos) - rad;
      if (d < maxDist && d < bestD) {
        bestD = d;
        best = { part: kp.mesh.userData.bossPart, point: partPos };
      }
    }
    return best;
  }

  update(dt) {
    if (this.cooldown > 0) this.cooldown -= dt;
    this.time += dt;
    if (this.mage) this.mage.update(dt);

    for (let i = 0; i < this.list.length; i++) {
      const w = this.list[i];
      if (w.maxAmmo !== Infinity && this.ammo[i] < w.maxAmmo) {
        this.reloadTimers[i] += dt;
        if (this.reloadTimers[i] >= w.reloadTime) {
          this.reloadTimers[i] = 0;
          this.ammo[i]++;
        }
      }
    }

    const allTargets = [...this.boss.hitMeshes, ...this.gameWorld.grappleTargets];
    let flying = false;

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;

      if (p.type === 'shield') {
        flying = true;
        this._updateShield(p, dt, allTargets, i);
        continue;
      }

      if (p.type === 'spear') {
        if (!p.stuck) {
          const step = p.vel.clone().multiplyScalar(dt);
          p.vel.y -= 6.5 * dt;
          const stepLen = step.length();
          if (stepLen > 0.001) {
            this.raycaster.set(p.pos, step.clone().normalize());
            this.raycaster.far = stepLen + 0.6;
            const hits = this.raycaster.intersectObjects(allTargets, false);
            if (hits.length > 0) {
              const h = hits[0];
              p.stuck = true;
              p.stuckMesh = h.object;
              p.stuckLocalPos = h.object.worldToLocal(h.point.clone());
              p.stuckPart = h.object.userData.isBoss ? h.object.userData.bossPart : null;
              p.mesh.position.copy(h.point);
              sound.playGrappleAttach();
              this.vfx.spawnLightningBurst(h.point, 0xffe455, 4, 4.5);
              continue;
            }
          }
          p.pos.add(step);
          p.mesh.position.copy(p.pos);
          p.mesh.lookAt(p.pos.clone().add(p.vel));
          if (Math.random() < 0.35) {
            this.vfx.spawnLightningBurst(p.pos, 0xffe455, 1, 2.2);
          }
          if (p.pos.y <= 0.2 || p.life <= 0) {
            this._detonateSpear(p);
            this.projectiles.splice(i, 1);
          }
        } else {
          if (p.stuckMesh) {
            const wp = p.stuckLocalPos.clone();
            p.stuckMesh.localToWorld(wp);
            p.mesh.position.copy(wp);
          }
          p.fuseTimer -= dt;
          p.beepAccum += dt;
          if (p.beepAccum > 0.2) {
            p.beepAccum = 0;
            sound.playBeep(1450);
            p.tipMat.emissiveIntensity = p.tipMat.emissiveIntensity > 2.5 ? 0.6 : 5.2;
            this.vfx.spawnLightningBurst(p.mesh.position, 0xffe455, 2, 3.2);
          }
          if (p.fuseTimer <= 0) {
            this._detonateSpear(p);
            this.projectiles.splice(i, 1);
          }
        }
      } else if (p.type === 'cannon' || p.type === 'cryo') {
        p.mesh.position.copy(p.body.position);
        p.mesh.quaternion.copy(p.body.quaternion);
        if (p.type === 'cryo') {
          p.mesh.rotation.x += dt * 7;
          p.mesh.rotation.y += dt * 5;
        } else if (Math.random() < 0.5) {
          this.vfx._spawnSprite(p.mesh.position, 0xff7722, 0.75, new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 3, (Math.random() - 0.5) * 4), 0.25, 4, -0.6, true);
        }

        const hitBoss = this._findClosestBossPart(p.mesh.position, p.type === 'cannon' ? 2.6 : 3.2);
        const hitGround = p.mesh.position.y <= 0.75;

        if (hitBoss || hitGround || p.life <= 0) {
          const pos = p.mesh.position.clone();
          if (p.type === 'cannon') {
            sound.playExplosion(1.0);
            this.vfx.spawnExplosion(pos, 0xff5522, 1.3);
            this.gameWorld.applyExplosionImpulse(pos, 20, 38);
            this.onCameraShake(0.48);
            if (this.onImpact) this.onImpact(0.5);
            const target = hitBoss || this._findClosestBossPart(pos, 8.5);
            if (target) {
              const res = this.boss.takeDamage(430, target.part, pos, 2.3);
              this.onDamagePopup(pos, res.finalDamage, res.isCrit, res.label || '煉獄炎砲!');
            }
          } else {
            sound.playIceBurst();
            this.vfx.spawnExplosion(pos, 0x55e2ff, 1.42);
            this.gameWorld.applyExplosionImpulse(pos, 24, 24);
            this.onCameraShake(0.38);
            if (this.onImpact) this.onImpact(0.55);
            const target = hitBoss || this._findClosestBossPart(pos, 15.0);
            if (target) {
              this.boss.applyCryoSlow(5.5, 36);
              const res = this.boss.takeDamage(260, target.part, pos, 1.5);
              this.onDamagePopup(pos, res.finalDamage, true, '霞冰爆凍結 + 失衡!');
            }
          }

          this.scene.remove(p.mesh);
          this.physWorld.removeBody(p.body);
          this.projectiles.splice(i, 1);
        }
      }
    }
    if (!flying && this.shieldRibbon) this.shieldRibbon.pushPoint(this.lastShieldPos, new THREE.Vector3(1, 0, 0), false, this.time);
  }
}
