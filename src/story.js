import * as THREE from 'three';
import { sound } from './audio.js';
import { SPEAKERS, HINTS, PROLOGUE, CHAPTERS, ENDINGS, BARKS } from './storyScript.js';

// Story mode: cutscenes played with the in-game camera, a dialogue box, one-liners during play, chapter objectives
// and the props the tutorial chapters need (moss grandpa, rings, yarn balls, the sleeping boss's Zzz).

const PROGRESS_KEY = 'titanBoss.storyProgress'; // number of chapters cleared (0..3)

export function getStoryProgress() {
  try {
    return Math.max(0, Math.min(3, parseInt(localStorage.getItem(PROGRESS_KEY) || '0', 10) || 0));
  } catch {
    return 0;
  }
}

function setStoryProgress(n) {
  try {
    if (n > getStoryProgress()) localStorage.setItem(PROGRESS_KEY, String(n));
  } catch {
    /* private mode */
  }
}

// ---------------------------------------------------------------- dialogue box (cutscenes, endings)
class DialogueBox {
  constructor() {
    const el = document.createElement('div');
    el.id = 'story-overlay';
    el.className = 'hidden';
    el.innerHTML = `
      <div class="sb-bar sb-top"></div>
      <div class="sb-bar sb-bottom"></div>
      <div class="sb-chapter hidden"><small></small><b></b></div>
      <div class="sb-box">
        <div class="sb-portrait"></div>
        <div class="sb-body"><div class="sb-name"></div><div class="sb-text"></div></div>
        <div class="sb-next">▼</div>
      </div>
      <button class="sb-skip" type="button">跳過 ⏭</button>
    `;
    document.body.appendChild(el);
    this.el = el;
    this.box = el.querySelector('.sb-box');
    this.portrait = el.querySelector('.sb-portrait');
    this.nameEl = el.querySelector('.sb-name');
    this.textEl = el.querySelector('.sb-text');
    this.card = el.querySelector('.sb-chapter');
    this.lines = [];
    this.i = 0;
    this.shown = 0;
    this.full = '';
    this.typing = false;
    this.onDone = null;
    this.onLine = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.sb-skip')) return;
      e.preventDefault();
      this.advance();
    });
    el.querySelector('.sb-skip').addEventListener('click', (e) => {
      e.stopPropagation();
      this.finish();
    });
  }

  get isOpen() {
    return !this.el.classList.contains('hidden');
  }

  // lines: [{s, t, shot}]; opts: { cinematic, card: {no, title}, onLine(line), onDone() }
  play(lines, { cinematic = true, card = null, onLine = null, onDone = null } = {}) {
    this.lines = lines;
    this.i = -1;
    this.onLine = onLine;
    this.onDone = onDone;
    this.el.classList.toggle('cinematic', cinematic);
    this.el.classList.remove('hidden');
    this.cardTimer = 0;
    if (card) {
      this.card.querySelector('small').textContent = `CHAPTER ${card.no}`;
      this.card.querySelector('b').textContent = card.title;
      this.card.classList.remove('hidden');
      this.box.classList.add('hidden');
      this.cardTimer = 2.2;
      sound.playSparkle(0.8);
    } else {
      this.card.classList.add('hidden');
      this._next();
    }
  }

  _next() {
    this.i++;
    if (this.i >= this.lines.length) {
      this.finish();
      return;
    }
    const line = this.lines[this.i];
    const sp = SPEAKERS[line.s] || SPEAKERS.narrator;
    this.box.classList.remove('hidden');
    this.box.style.setProperty('--sp-color', sp.color);
    this.portrait.textContent = sp.icon;
    this.nameEl.textContent = sp.name;
    this.full = line.t;
    this.shown = 0;
    this.typing = true;
    this.textEl.textContent = '';
    this.box.classList.remove('done');
    if (this.onLine) this.onLine(line);
  }

  advance() {
    if (!this.isOpen) return;
    if (this.cardTimer > 0) {
      this.cardTimer = 0;
      this.card.classList.add('hidden');
      this._next();
      return;
    }
    if (this.typing) {
      this.shown = this.full.length;
      return;
    }
    sound.playBeep(880);
    this._next();
  }

  finish() {
    if (!this.isOpen) return;
    this.el.classList.add('hidden');
    this.card.classList.add('hidden');
    const cb = this.onDone;
    this.onDone = null;
    if (cb) cb();
  }

  update(dt) {
    if (!this.isOpen) return;
    if (this.cardTimer > 0) {
      this.cardTimer -= dt;
      if (this.cardTimer <= 0) {
        this.card.classList.add('hidden');
        this._next();
      }
      return;
    }
    if (this.typing) {
      this.shown = Math.min(this.full.length, this.shown + dt * 32);
      this.textEl.textContent = this.full.slice(0, Math.floor(this.shown));
      if (this.shown >= this.full.length) {
        this.typing = false;
        this.box.classList.add('done');
      }
    }
  }
}

// ---------------------------------------------------------------- one-liners during play (non-blocking)
class BarkLine {
  constructor(parent) {
    const el = document.createElement('div');
    el.id = 'story-bark';
    el.className = 'hidden';
    el.innerHTML = '<span class="bk-icon"></span><span class="bk-name"></span><span class="bk-text"></span>';
    parent.appendChild(el);
    this.el = el;
    this.queue = [];
    this.timer = 0;
  }

  say(speaker, text) {
    if (this.queue.length > 2) return;
    this.queue.push([speaker, text]);
    if (this.timer <= 0) this._show();
  }

  _show() {
    const next = this.queue.shift();
    if (!next) {
      this.el.classList.add('hidden');
      return;
    }
    const sp = SPEAKERS[next[0]] || SPEAKERS.narrator;
    this.el.style.setProperty('--sp-color', sp.color);
    this.el.querySelector('.bk-icon').textContent = sp.icon;
    this.el.querySelector('.bk-name').textContent = sp.name;
    this.el.querySelector('.bk-text').textContent = next[1];
    this.el.classList.remove('hidden');
    this.el.classList.remove('pop');
    void this.el.offsetWidth;
    this.el.classList.add('pop');
    this.timer = 2.4 + next[1].length * 0.06;
  }

  clear() {
    this.queue.length = 0;
    this.timer = 0;
    this.el.classList.add('hidden');
  }

  update(dt) {
    if (this.timer > 0) {
      this.timer -= dt;
      if (this.timer <= 0) this._show();
    }
  }
}

// ---------------------------------------------------------------- objective checklist
class ObjectivePanel {
  constructor(parent) {
    const el = document.createElement('div');
    el.id = 'story-objectives';
    el.className = 'hidden';
    parent.appendChild(el);
    this.el = el;
  }

  show(chapter, items) {
    this.el.innerHTML = `<div class="ob-title">第${chapter.no}章・${chapter.title}</div>` +
      items.map((it) => `<div class="ob-item" data-id="${it.id}"><span class="ob-box"></span><span class="ob-text"></span></div>`).join('');
    this.el.classList.remove('hidden');
    this.render(items);
  }

  render(items) {
    for (const it of items) {
      const row = this.el.querySelector(`[data-id="${it.id}"]`);
      if (!row) continue;
      row.classList.toggle('done', it.done);
      row.querySelector('.ob-text').textContent = it.need > 1 ? `${it.text} ${Math.min(it.count, it.need)}/${it.need}` : it.text;
    }
  }

  hide() {
    this.el.classList.add('hidden');
  }
}

// ---------------------------------------------------------------- props
function makeMossGrandpa() {
  const g = new THREE.Group();
  const moss = new THREE.MeshLambertMaterial({ color: 0x5e8f38 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), moss);
  body.scale.set(1, 0.78, 1);
  body.position.y = 0.42;
  g.add(body);
  const tuft = new THREE.MeshLambertMaterial({ color: 0x7fb24a });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), tuft);
    b.position.set(Math.cos(a) * 0.42, 0.55 + Math.sin(i * 2.1) * 0.08, Math.sin(a) * 0.42);
    g.add(b);
  }
  const white = new THREE.MeshLambertMaterial({ color: 0xf6f2e6 });
  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.55, 14), white);
  beard.rotation.x = Math.PI;
  beard.position.set(0, 0.26, 0.42);
  g.add(beard);
  for (const s of [-1, 1]) {
    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), white);
    brow.scale.set(1.4, 0.6, 0.8);
    brow.position.set(0.17 * s, 0.68, 0.46);
    g.add(brow);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), new THREE.MeshBasicMaterial({ color: 0x1a1410 }));
    eye.position.set(0.15 * s, 0.58, 0.5);
    g.add(eye);
  }
  const hatMat = new THREE.MeshLambertMaterial({ color: 0x6a4fb0 });
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.05, 20), hatMat);
  brim.position.y = 0.82;
  g.add(brim);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.9, 18), hatMat);
  hat.position.set(0.05, 1.25, -0.04);
  hat.rotation.z = -0.25;
  g.add(hat);
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.08), new THREE.MeshBasicMaterial({ color: 0xffe27a }));
  star.position.set(0.12, 1.15, 0.28);
  g.add(star);
  g.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  return g;
}

function makeTextSprite(text, color = '#ffffff', size = 128) {
  const c = document.createElement('canvas');
  c.width = size * 4;
  c.height = size * 1.5;
  const ctx = c.getContext('2d');
  ctx.font = `900 ${size}px "Noto Sans TC", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = size * 0.12;
  ctx.strokeStyle = 'rgba(30,30,60,0.85)';
  ctx.strokeText(text, c.width / 2, c.height / 2);
  ctx.fillStyle = color;
  ctx.fillText(text, c.width / 2, c.height / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(8, 3, 1);
  return sp;
}

function makeRing() {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3, 0.28, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  const inner = new THREE.Mesh(
    new THREE.RingGeometry(0.2, 2.75, 40),
    new THREE.MeshBasicMaterial({ color: 0xfff3c0, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })
  );
  g.add(ring, inner);
  return g;
}

function makeYarnBall(color) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 128, 64);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  for (let i = -8; i < 24; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 8, 0);
    ctx.lineTo(i * 8 + 40, 64);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1.2, 24, 16), new THREE.MeshLambertMaterial({ map: tex }));
  ball.castShadow = true;
  const g = new THREE.Group();
  g.add(ball);
  // a loose strand hanging down
  const pts = [];
  for (let i = 0; i <= 8; i++) pts.push(new THREE.Vector3(Math.sin(i * 0.9) * 0.3, -1.1 - i * 0.45, Math.cos(i * 0.7) * 0.2));
  const strand = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.06, 5), new THREE.MeshLambertMaterial({ color }));
  g.add(strand);
  g.userData.ball = ball;
  return g;
}

// ---------------------------------------------------------------- director
export class StoryDirector {
  // ctx: game accessors from main.js (scene, camera, boss, player, magic, gameWorld, vfx, isTouch, setState,
  //      getState, lockPointer, unlockPointer, resetStats, refillPlayer)
  constructor(ctx, hudEl) {
    this.ctx = ctx;
    this.dialogue = new DialogueBox();
    this.bark = new BarkLine(hudEl);
    this.objectives = new ObjectivePanel(hudEl);
    this.mode = 'off'; // off | quick | story
    this.chapter = 0;
    this.items = [];
    this.props = [];
    this.extraTargets = [];
    this.shot = null;
    this.camPos = new THREE.Vector3();
    this.camLook = new THREE.Vector3();
    this.camGoalPos = new THREE.Vector3();
    this.camGoalLook = new THREE.Vector3();
    this.camT = 0;
    this.barkIdx = {};
    this.barkCooldown = {};
    this.flags = {};
  }

  get bossAsleep() {
    return this.mode === 'story' && this.chapter < 3;
  }

  get hints() {
    return this.ctx.isTouch ? HINTS.touch : HINTS.desk;
  }

  _fill(lines) {
    const h = this.hints;
    return lines.map((l) => ({ ...l, t: l.t.replace('{hook}', h.hook).replace('{spells}', h.spells).replace('{attack}', h.attack) }));
  }

  // ---- entry points (called right after main.js built a fresh battle)
  startQuick() {
    this._reset();
    this.mode = 'quick';
    this.chapter = 3;
    this.battleTime = 0;
  }

  startStory(chapter) {
    this._reset();
    this.mode = 'story';
    this._setupChapter(chapter);
    const ch = CHAPTERS[chapter - 1];
    const intro = this._fill(ch.intro);
    if (chapter === 1) {
      this._cutscene(this._fill(PROLOGUE), null, () => this._cutscene(intro, ch, () => this._beginPlay()));
    } else {
      this._cutscene(intro, ch, () => this._beginPlay());
    }
  }

  _reset() {
    this.dialogue.finish();
    this.bark.clear();
    this.objectives.hide();
    this.items = [];
    this.props = [];
    this.extraTargets.length = 0;
    this.barkIdx = {};
    this.barkCooldown = {};
    this.flags = {};
    this.lastPhase = 1;
    this.lastState = '';
    this.battleTime = 0;
    this.chapterDone = false;
  }

  // ---- chapter setup: props + objectives
  _setupChapter(n) {
    const { scene, boss, player } = this.ctx;
    this.chapter = n;
    this.chapterDone = false;
    for (const p of this.props) scene.remove(p);
    this.props = [];
    this.extraTargets.length = 0;
    this.rings = [];
    this.balls = [];
    boss.asleep = n < 3;

    // moss grandpa stands beside the hero (chapters 1-2)
    if (n < 3) {
      const pp = player.getPosition();
      const moss = makeMossGrandpa();
      const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
      const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
      moss.position.copy(pp).addScaledVector(fwd, 3.2).addScaledVector(right, -1.6);
      moss.position.y = 0;
      scene.add(moss);
      this.moss = moss;
      this.props.push(moss);
      // Zzz over the sleeping boss
      this.zzz = makeTextSprite('Z z z', '#ffffff');
      scene.add(this.zzz);
      this.props.push(this.zzz);
    } else {
      this.moss = null;
      this.zzz = null;
    }

    if (n === 1) {
      const spots = [
        [30, 14, 30],
        [-38, 20, 10],
        [8, 26, -40],
      ];
      for (const [x, y, z] of spots) {
        const r = makeRing();
        r.position.set(x, y, z);
        scene.add(r);
        this.props.push(r);
        this.rings.push({ mesh: r, done: false });
      }
      this.items = [
        { id: 'hook', text: '射出鉤索盪起來', need: 1, count: 0, done: false },
        { id: 'rings', text: '穿過空中光圈', need: 3, count: 0, done: false },
        { id: 'high', text: '飛到 30 公尺高空', need: 1, count: 0, done: false },
        { id: 'supply', text: '到綠色補給站補給', need: 1, count: 0, done: false },
      ];
    } else if (n === 2) {
      const spots = [
        [14, 7, -8, '#e8432e'],
        [-13, 8, 9, '#4f7fe0'],
        [5, 10, 17, '#f0b93a'],
      ];
      for (const [x, y, z, col] of spots) {
        const b = makeYarnBall(col);
        b.position.set(x, y, z);
        b.userData.baseY = y;
        scene.add(b);
        this.props.push(b);
        this.balls.push({ mesh: b, done: false });
        b.userData.ball.userData.yarnBall = true;
        this.extraTargets.push(b.userData.ball);
      }
      this.items = [
        { id: 'balls', text: '用魔法打破毛線球（✨ 會自動追蹤）', need: 3, count: 0, done: false },
        { id: 'fire', text: '集滿氣放出 🔥 巨型火球', need: 1, count: 0, done: false },
        { id: 'wind', text: '集氣放出 🌪️ 龍捲氣流衝上天', need: 1, count: 0, done: false },
        { id: 'bloom', text: '用 🌸 花之癒回復 HP', need: 1, count: 0, done: false },
      ];
    } else {
      this.items = [];
    }
  }

  _beginPlay() {
    const { player } = this.ctx;
    this.ctx.refillPlayer();
    if (this.chapter === 3) this.ctx.resetStats();
    if (this.items.length) this.objectives.show(CHAPTERS[this.chapter - 1], this.items);
    else this.objectives.hide();
    this.battleTime = 0;
    if (player) player.isDead = false;
    this.ctx.setState('playing');
    this.ctx.lockPointer();
  }

  _cutscene(lines, chapterCard, done) {
    this.ctx.setState('cutscene');
    this.ctx.unlockPointer();
    this.bark.clear();
    this.shotTime = 0;
    this._setShot(lines[0] && lines[0].shot ? lines[0].shot : 'wide', true);
    this.dialogue.play(lines, {
      card: chapterCard ? { no: chapterCard.no, title: chapterCard.title } : null,
      onLine: (line) => line.shot && this._setShot(line.shot),
      onDone: done,
    });
  }

  // ---- camera shots
  _setShot(name, snap = false) {
    const { boss, player, camera } = this.ctx;
    const bp = boss.root.position;
    const pp = player.getPosition();
    const P = new THREE.Vector3();
    const L = new THREE.Vector3();
    switch (name) {
      case 'sky':
        P.set(pp.x - 6, 6, pp.z + 14);
        L.set(pp.x + 20, 55, pp.z - 90);
        break;
      case 'meadow':
        P.set(-52, 1.4, 44);
        L.set(-20, 3, 10);
        break;
      case 'boss':
        P.set(bp.x + 34, 10, bp.z + 38);
        L.set(bp.x, 17, bp.z);
        break;
      case 'bossClose':
        P.set(bp.x + 12, 27, bp.z + 20);
        L.set(bp.x, 27.5, bp.z);
        break;
      case 'wide':
        P.set(0, 42, 74);
        L.set(0, 6, -4);
        break;
      case 'rings':
        P.set(pp.x, 6, pp.z + 10);
        L.set(0, 20, 0);
        break;
      case 'balls':
        P.set(pp.x * 0.6, 4, pp.z * 0.6 + 12);
        L.set(0, 8, 4);
        break;
      case 'moss': {
        const m = this.moss ? this.moss.position : pp;
        const toHero = pp.clone().sub(m).setY(0).normalize();
        P.copy(m).addScaledVector(toHero, 3.4).add(new THREE.Vector3(0.8, 1.6, 0));
        L.copy(m).add(new THREE.Vector3(0, 0.8, 0));
        break;
      }
      case 'hero':
      default: {
        const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
        P.copy(pp).addScaledVector(fwd, 3.6).add(new THREE.Vector3(1.2, 0.6, 0));
        L.copy(pp).add(new THREE.Vector3(0, 0.4, 0));
        break;
      }
    }
    this.camGoalPos.copy(P);
    this.camGoalLook.copy(L);
    if (snap || !this.shot) {
      this.camPos.copy(P);
      this.camLook.copy(L);
    }
    this.shot = name;
    this.shotTime = 0;
    if (camera) camera.position.copy(this.camPos);
  }

  // called every frame while gameState === 'cutscene'
  updateCutscene(dt) {
    const { camera } = this.ctx;
    this.dialogue.update(dt);
    this.shotTime += dt;
    const k = 1 - Math.exp(-dt * 3.2);
    this.camPos.lerp(this.camGoalPos, k);
    this.camLook.lerp(this.camGoalLook, k);
    // slow push-in while a shot holds
    const drift = Math.min(this.shotTime, 8) * 0.025;
    const pos = this.camPos.clone().lerp(this.camLook, drift);
    camera.position.copy(pos);
    camera.lookAt(this.camLook);
    this._updateProps(dt);
  }

  // ---- play-time logic (objectives + barks); dt in game seconds
  update(dt) {
    this.dialogue.update(dt);
    this.bark.update(dt);
    this._updateProps(dt);
    for (const k in this.barkCooldown) this.barkCooldown[k] -= dt;
    if (this.mode === 'off') return;
    this.battleTime += dt;
    const { boss, player } = this.ctx;

    if (this.mode === 'story' && this.chapter < 3) {
      this._updateTutorial(dt);
      return;
    }

    // battle one-liners (quick battle and chapter 3)
    if (!this.flags.start && this.battleTime > 1.2) {
      this.flags.start = true;
      this._bark('battleStart');
    }
    if (boss.phase === 2 && this.lastPhase !== 2) this._barkAll('phase2');
    this.lastPhase = boss.phase;
    if (boss.state === 'stagger' && this.lastState !== 'stagger') this._bark('stagger', 14, 2);
    this.lastState = boss.state;
    if (!this.flags.bossLow && !boss.isDead && boss.hp < boss.maxHp * 0.25) {
      this.flags.bossLow = true;
      this._barkAll('bossLow');
    }
    if (player && !player.isDead && player.hp < 30) this._bark('lowHp', 30);
  }

  _updateTutorial() {
    const { player } = this.ctx;
    const pos = player.getPosition();
    if (this.chapter === 1) {
      if (player.hasActiveHook()) this._tick('hook');
      for (const r of this.rings) {
        if (r.done) continue;
        if (r.mesh.position.distanceTo(pos) < 3.8) {
          r.done = true;
          this.ctx.vfx.spawnShockwave(r.mesh.position.clone(), 0xffe27a, 6);
          sound.playSparkle(1.2);
          r.mesh.visible = false;
          this._tick('rings');
          this._bark('ringPass', 0);
        }
      }
      if (pos.y > 30 && !this._item('high').done) {
        this._tick('high');
        this._bark('high', 0);
      }
    }
    if (this.battleTime > 25 && !this.flags.snore) {
      this.flags.snore = true;
      this._bark('snore', 0);
    }
  }

  _item(id) {
    return this.items.find((i) => i.id === id) || { done: true };
  }

  _tick(id) {
    const it = this._item(id);
    if (it.done) return;
    it.count++;
    if (it.count >= it.need) {
      it.done = true;
      sound.playBeep(1320);
    }
    this.objectives.render(this.items);
    if (!this.chapterDone && this.items.length && this.items.every((i) => i.done)) {
      this.chapterDone = true;
      setTimeout(() => this._chapterComplete(), 1100);
    }
  }

  _chapterComplete() {
    if (this.ctx.getState() !== 'playing' || this.mode !== 'story') return;
    const ch = CHAPTERS[this.chapter - 1];
    setStoryProgress(this.chapter);
    this.objectives.hide();
    this.ctx.clearInput();
    this._cutscene(this._fill(ch.outro), null, () => {
      const next = this.chapter + 1;
      this._setupChapter(next);
      const nch = CHAPTERS[next - 1];
      this._cutscene(this._fill(nch.intro), nch, () => this._beginPlay());
    });
  }

  _updateProps(dt) {
    const { boss, player } = this.ctx;
    const t = performance.now() / 1000;
    if (this.zzz) {
      this.zzz.visible = !!boss.asleep;
      const bp = boss.root.position;
      this.zzz.position.set(bp.x + 3, 36 + Math.sin(t * 1.3) * 1.2, bp.z);
      this.zzz.material.opacity = 0.6 + Math.sin(t * 2.0) * 0.35;
    }
    if (this.moss && player) {
      const pp = player.getPosition();
      this.moss.lookAt(pp.x, 0, pp.z);
      this.moss.position.y = Math.abs(Math.sin(t * 2.4)) * 0.08;
    }
    if (this.rings) {
      for (const r of this.rings) {
        r.mesh.rotation.y = t * 0.9;
        const s = 1 + Math.sin(t * 3) * 0.05;
        r.mesh.scale.setScalar(s);
      }
    }
    if (this.balls) {
      for (const b of this.balls) {
        if (b.done) continue;
        b.mesh.position.y = b.mesh.userData.baseY + Math.sin(t * 1.5 + b.mesh.position.x) * 0.5;
        b.mesh.rotation.y = t * 0.6;
      }
    }
  }

  // ---- hooks from main / magic
  onCast(id, level) {
    if (this.mode === 'off') return;
    if (this.mode === 'story' && this.chapter === 2) {
      if (id === 'fire' && level >= 0.95) {
        this._tick('fire');
        this._bark('sleepFire', 0);
      }
      if (id === 'wind' && level >= 0.5) this._tick('wind');
      if (id === 'bloom') this._tick('bloom');
      return;
    }
    if (this.bossAsleep) return;
    if (id === 'fire') this._bark('fire', 25);
    if (id === 'thunder') this._bark('thunder', 25);
    if (id === 'wind' && level >= 0.5) this._bark('wind', 30);
    if (id === 'bloom') this._bark('bloom', 40);
  }

  onSpellImpact(kind, point, obj) {
    if (!this.balls || !this.balls.length) return;
    const reach = kind === 'fire' ? 6 : kind === 'thunder' ? 5 : 2.6;
    for (const b of this.balls) {
      if (b.done) continue;
      const ballMesh = b.mesh.userData.ball;
      if (obj === ballMesh || b.mesh.position.distanceTo(point) < reach) {
        b.done = true;
        this.ctx.vfx.spawnExplosion(b.mesh.position.clone(), 0xffb3de, 0.6);
        sound.playSparkle(0.9);
        b.mesh.visible = false;
        const i = this.extraTargets.indexOf(ballMesh);
        if (i >= 0) this.extraTargets.splice(i, 1);
        this._tick('balls');
        this._bark('ballBreak', 0);
      }
    }
  }

  onDamage(dmg, isCrit, label) {
    if (this.mode === 'off') return;
    if (this.bossAsleep) {
      this._bark('hitSleeping', 20);
      return;
    }
    if (isCrit && /後頸/.test(label || '')) this._bark('napeCrit', 12);
  }

  onSupply() {
    if (this.mode === 'story' && this.chapter === 1) this._tick('supply');
  }

  // ---- endings (story mode only): dialogue over the slow-motion finish, then the result screen
  playEnding(isVictory, difficulty, done) {
    if (this.mode !== 'story') {
      done();
      return;
    }
    this.bark.clear();
    this.objectives.hide();
    let lines;
    if (isVictory) {
      setStoryProgress(3);
      lines = [...ENDINGS.win, ...(difficulty === 'nightmare' ? ENDINGS.winNightmare : []), ...ENDINGS.winEnd];
    } else {
      lines = ENDINGS.lose;
    }
    this.dialogue.play(lines, { cinematic: false, onDone: done });
  }

  _bark(event, cooldown = 0, step = 1) {
    if (this.barkCooldown[event] > 0) return;
    const list = BARKS[event];
    if (!list) return;
    const i = this.barkIdx[event] || 0;
    if (cooldown === 0 && i >= list.length) return; // one-shot events: each line once
    const line = list[i % list.length];
    this.barkIdx[event] = i + 1;
    this.barkCooldown[event] = cooldown;
    this.bark.say(line[0], line[1]);
    // stagger: the second line answers the first
    if (step > 1 && list[(i + 1) % list.length]) {
      const reply = list[(i + 1) % list.length];
      this.barkIdx[event] = i + 2;
      this.bark.say(reply[0], reply[1]);
    }
  }

  _barkAll(event) {
    for (const [s, t] of BARKS[event] || []) this.bark.say(s, t);
  }

  hideAll() {
    this.bark.clear();
    this.objectives.hide();
  }
}
