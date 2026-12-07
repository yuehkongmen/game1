import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import './style.css';
import { sound } from './audio.js';
import { GameWorld } from './world.js';
import { TitanBoss } from './boss.js';
import { Player } from './player.js';
import { VFXSystem, WeaponSystem, WEAPONS, LOADOUTS } from './weapons.js';
import { loadSculptGeometry } from './animeShader.js';

// DOM References
const canvas = document.getElementById('game-canvas');
const hudEl = document.getElementById('hud');
const startScreen = document.getElementById('start-screen');
const pauseScreen = document.getElementById('pause-screen');
const endScreen = document.getElementById('end-screen');
const worldOverlay = document.getElementById('world-overlay');
const napeIndicator = document.getElementById('nape-indicator');
const speedLines = document.getElementById('speed-lines');
const damageVignette = document.getElementById('damage-vignette');

const bossHpFill = document.getElementById('boss-hp-fill');
const bossHpText = document.getElementById('boss-hp-text');
const bossStaggerFill = document.getElementById('boss-stagger-fill');
const bossPhaseBadge = document.getElementById('boss-phase-badge');
const bossAvatarWrap = document.getElementById('boss-avatar-wrap');
const bossAlert = document.getElementById('boss-alert');

const crosshair = document.getElementById('crosshair');
const chLabel = document.getElementById('ch-label');
const speedValEl = document.getElementById('speed-val');
const speedMultEl = document.getElementById('speed-mult');
const playerHpFill = document.getElementById('player-hp-fill');
const playerHpText = document.getElementById('player-hp-text');
const playerGasFill = document.getElementById('player-gas-fill');
const playerGasText = document.getElementById('player-gas-text');
const weaponBarEl = document.getElementById('weapon-bar');
const toastArea = document.getElementById('toast-area');

// Renderer & Camera
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.2, 480);

// Environment reflection map (PMREM) for crisp metallic glasses, blades & glossy boots
const pmrem = new THREE.PMREMGenerator(renderer);
const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);

// Game State
let scene, physWorld, gameWorld, vfx, boss, player, weapons, composer, animeFilmPass;
let gameState = 'title'; // title | playing | paused | victory | defeat
let currentDifficulty = 'normal';

// 台積電隊長 is an unlockable hero: beat the boss on 魔王降臨 (nightmare) once, remembered in localStorage
const CAPTAIN_UNLOCK_KEY = 'titanBoss.captainUnlocked';
function isCaptainUnlocked() {
  try { return localStorage.getItem(CAPTAIN_UNLOCK_KEY) === '1'; } catch { return false; }
}
function setCaptainUnlocked(v) {
  try {
    if (v) localStorage.setItem(CAPTAIN_UNLOCK_KEY, '1');
    else localStorage.removeItem(CAPTAIN_UNLOCK_KEY);
  } catch { /* storage blocked: unlock lasts for this page only */ }
  refreshHeroLock(v);
}
const CAPTAIN_INFO = { name: '台積電隊長', desc: '丟出晶圓盾牌・彈射回旋', avatar: './assets/captain_avatar.png' };
function refreshHeroLock(unlocked = isCaptainUnlocked()) {
  const opt = document.getElementById('hero-opt-captain');
  if (!opt) return;
  const input = opt.querySelector('input');
  opt.classList.toggle('locked', !unlocked);
  input.disabled = !unlocked;
  opt.title = unlocked ? '' : '擊敗「魔王降臨」難度的大魔王即可解鎖';
  // keep the hero secret until unlocked: no name, no portrait request
  const icon = opt.querySelector('.hero-icon, img');
  if (unlocked && icon.tagName !== 'IMG') {
    const img = document.createElement('img');
    img.src = CAPTAIN_INFO.avatar;
    img.alt = CAPTAIN_INFO.name;
    icon.replaceWith(img);
  } else if (!unlocked && icon.tagName === 'IMG') {
    const q = document.createElement('span');
    q.className = 'hero-icon hero-mystery';
    q.textContent = '？';
    icon.replaceWith(q);
  }
  opt.querySelector('.hero-name').textContent = unlocked ? CAPTAIN_INFO.name : '？？？';
  opt.querySelector('.hero-desc').textContent = unlocked ? CAPTAIN_INFO.desc : '';
  if (!unlocked && input.checked) document.querySelector('input[name="hero"][value="scout"]').checked = true;
}
refreshHeroLock();
// Dev-only inspection hook (stripped from production builds)
if (import.meta.env.DEV) {
  window.__game = {
    get boss() { return boss; },
    get composer() { return composer; },
    get player() { return player; },
    get weapons() { return weapons; },
    get vfx() { return vfx; },
    get world() { return gameWorld; },
    get state() { return gameState; },
    camera,
    setState(s) { gameState = s; },
    unlockCaptain() { setCaptainUnlocked(true); },
    lockCaptain() { setCaptainUnlocked(false); },
    finish(v) { finishGame(v); },
  };
}
let clock = new THREE.Clock();
let elapsedPlayTime = 0;
let totalHits = 0;
let maxSingleHit = 0;
let cameraShake = 0;
let hitStopTimer = 0;
let impactFlash = 0;
let lastPlayerHp = 100;
let lastBossPhase = 1;
let lastBossStaggered = false;
let endDelayTimer = 0;

// Custom Anime Film Color-Grading + Vignette + Sakuga Chromatic Impact Shader
const AnimeFilmShader = {
  uniforms: {
    tDiffuse: { value: null },
    uImpact: { value: 0.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uImpact;
    varying vec2 vUv;

    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir);

      // Subtle radial chromatic aberration that spikes dramatically on CRIT / Explosion impacts!
      float ca = 0.0012 + uImpact * 0.014;
      vec2 off = dir * ca;
      float r = texture2D(tDiffuse, vUv + off).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - off).b;
      vec3 col = vec3(r, g, b);

      // Anime Blu-ray warm golden-hour vibrancy & crisp contrast curve
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, 1.16);
      col *= vec3(1.03, 1.005, 0.98);
      col = smoothstep(vec3(-0.02), vec3(1.02), col);

      // Brief high-contrast sakuga impact luminance flash on CRIT!
      col += vec3(0.26, 0.22, 0.14) * uImpact * uImpact;

      // Soft cinematic anime film edge vignette
      float vig = smoothstep(0.95, 0.38, dist);
      col *= mix(0.76, 1.0, vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

// Build Weapon Bar DOM
const weaponSlotEls = [];
function buildWeaponBar() {
  weaponBarEl.innerHTML = '';
  weaponSlotEls.length = 0;
  for (const w of weapons ? weapons.list : WEAPONS) {
    const slot = document.createElement('div');
    slot.className = 'weapon-slot';
    slot.style.setProperty('--w-color', w.color);
    slot.innerHTML = `
      <div class="w-top">
        <span class="w-key">${w.key}</span>
        <span class="w-ammo">∞</span>
      </div>
      <div class="w-name">${w.name}</div>
      <div class="w-reload-track"><div class="w-reload-fill"></div></div>
    `;
    weaponBarEl.appendChild(slot);
    weaponSlotEls.push({
      el: slot,
      ammoEl: slot.querySelector('.w-ammo'),
      reloadEl: slot.querySelector('.w-reload-fill'),
    });
  }
}
buildWeaponBar();

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastArea.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function addCameraShake(amt) {
  cameraShake = Math.min(1.6, Math.max(cameraShake, amt));
}

function spawnDamagePopup(worldPos, dmg, isCrit, label) {
  if (dmg <= 0) return;
  totalHits++;
  if (dmg > maxSingleHit) maxSingleHit = dmg;

  const proj = worldPos.clone().project(camera);
  if (proj.z > 1) return;
  const x = (proj.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-proj.y * 0.5 + 0.5) * window.innerHeight;

  const el = document.createElement('div');
  el.className = `dmg-popup ${isCrit ? 'crit' : 'normal'}`;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.innerHTML = `${isCrit ? '💥 ' : ''}${dmg}${label ? `<span class="dmg-sub">${label}</span>` : ''}`;
  worldOverlay.appendChild(el);
  setTimeout(() => el.remove(), 960);
}

let bossSculptGeo = null;
let heroSculptGeo = null;
let captainSculptGeo = null; // 台積電隊長 (optional asset: falls back to the scout hero if missing)

function initBattle(difficulty = 'normal', heroType = 'scout') {
  scene = new THREE.Scene();
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.45;

  physWorld = new CANNON.World({
    gravity: new CANNON.Vec3(0, -24, 0),
  });
  physWorld.broadphase = new CANNON.SAPBroadphase(physWorld);
  physWorld.allowSleep = true;

  vfx = new VFXSystem(scene);
  gameWorld = new GameWorld(scene, physWorld);
  boss = new TitanBoss(scene, physWorld, gameWorld, vfx, bossSculptGeo, difficulty);

  player = new Player(scene, physWorld, gameWorld, boss, vfx, heroSculptGeo, () => {
    weapons.refillAllAmmo();
    showToast('⚡ 補給完成！瓦斯・彈藥已全滿 +30 HP');
  }, heroType, captainSculptGeo);

  weapons = new WeaponSystem(
    scene,
    physWorld,
    gameWorld,
    boss,
    vfx,
    spawnDamagePopup,
    addCameraShake,
    (idx) => player.setEquippedWeapon(idx),
    (strength) => {
      impactFlash = Math.min(1.0, Math.max(impactFlash, strength));
      if (strength >= 0.85) hitStopTimer = 0.048; // 48ms sakuga CRIT hit-stop!
    },
    LOADOUTS[player.heroType]
  );

  // Rebuild weapon labels if updated
  buildWeaponBar();

  // Cinematic Anime Post-Processing Pipeline: Bloom + Anime Color Grade / Chromatic Impact + ACES Output
  if (composer) composer.dispose();
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.42,
    0.55,
    1.12
  );
  composer.addPass(bloomPass);
  animeFilmPass = new ShaderPass(AnimeFilmShader);
  composer.addPass(animeFilmPass);
  composer.addPass(new OutputPass());

  elapsedPlayTime = 0;
  totalHits = 0;
  maxSingleHit = 0;
  cameraShake = 0;
  hitStopTimer = 0;
  impactFlash = 0;
  lastPlayerHp = player.hp;
  lastBossPhase = 1;
  lastBossStaggered = false;
  endDelayTimer = 0;
}

// Start stays disabled until the meshes are in (avoids a dead click on slow connections)
const btnStart = document.getElementById('btn-start');
const btnStartLabel = '開始討伐！獻出心臟！';

// Preload high-poly seamless SDF-sculpted Boss & Hero meshes, then initialize live 3D Title backdrop!
Promise.all([
  loadSculptGeometry('./assets/boss_sculpt.bin'),
  loadSculptGeometry('./assets/hero_sculpt.bin'),
  loadSculptGeometry('./assets/boss_head.bin'),
  loadSculptGeometry('./assets/boss_hair.bin'),
  loadSculptGeometry('./assets/boss_hand.bin'),
  loadSculptGeometry('./assets/captain.bin').catch(() => null),
]).then(([bGeo, hGeo, headGeo, hairGeo, handGeo, capGeo]) => {
  bossSculptGeo = { body: bGeo, head: headGeo, hair: hairGeo, hand: handGeo };
  heroSculptGeo = hGeo;
  captainSculptGeo = capGeo;
  initBattle('normal');
  animate();
  btnStart.disabled = false;
  btnStart.textContent = btnStartLabel;
}).catch((err) => {
  console.error(err);
  btnStart.textContent = '模型載入失敗，請重新整理頁面';
});

function requestLock() {
  if (!canvas.requestPointerLock) return;
  try {
    const res = canvas.requestPointerLock();
    if (res && typeof res.catch === 'function') {
      res.catch(() => {});
    }
  } catch {
    // Pointer lock may be unavailable in embedded/sandboxed contexts; fallback controls stay active
  }
}

function startGame() {
  if (!bossSculptGeo) return;
  sound.init();
  const diffInput = document.querySelector('input[name="difficulty"]:checked');
  const difficulty = diffInput ? diffInput.value : 'normal';
  const heroInput = document.querySelector('input[name="hero"]:checked');
  let heroType = heroInput ? heroInput.value : 'scout';
  if (heroType === 'captain' && !isCaptainUnlocked()) heroType = 'scout';
  currentDifficulty = difficulty;
  initBattle(difficulty, heroType);

  startScreen.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  hudEl.classList.remove('hidden');
  gameState = 'playing';
  clock.getDelta();
  requestLock();
  showToast('⚔️ 鎖定高塔或巨人按「右鍵」飛躍！削弱腳踝或直取發光後頸！');
}

function finishGame(isVictory) {
  gameState = isVictory ? 'victory' : 'defeat';
  if (document.pointerLockElement) document.exitPointerLock();
  sound.setGasJet(false);

  const badge = document.getElementById('end-badge');
  const title = document.getElementById('end-title');
  const desc = document.getElementById('end-desc');
  const statsEl = document.getElementById('end-stats');

  const unlockEl = document.getElementById('end-unlock');
  unlockEl.classList.add('hidden');

  if (isVictory) {
    badge.textContent = 'VICTORY';
    badge.className = 'end-badge';
    title.textContent = '大魔王討伐成功！';
    desc.textContent = '後頸已被精準貫穿，32 公尺針織大魔王化作蒸氣倒下！人類獲得了勝利！';
    if (currentDifficulty === 'nightmare' && !isCaptainUnlocked()) {
      setCaptainUnlocked(true);
      document.querySelector('input[name="hero"][value="captain"]').checked = true;
      unlockEl.innerHTML = `
        <img src="${CAPTAIN_INFO.avatar}" alt="${CAPTAIN_INFO.name}" />
        <div><b>新角色解鎖：${CAPTAIN_INFO.name}！</b><small>已自動選用，按「再戰一場」就能丟出晶圓盾牌</small></div>`;
      unlockEl.classList.remove('hidden');
      title.textContent = '魔王降臨・討伐成功！';
    }
  } else {
    badge.textContent = 'DEFEAT';
    badge.className = 'end-badge defeat';
    title.textContent = '討伐失敗...';
    desc.textContent = '大魔王的壓倒性力量將你擊飛！利用綠色補給箱與冰爆彈再試一次！';
  }

  const mins = Math.floor(elapsedPlayTime / 60);
  const secs = Math.floor(elapsedPlayTime % 60).toString().padStart(2, '0');
  statsEl.innerHTML = `
    <div class="stat-box"><div class="sv">${mins}:${secs}</div><div class="sl">戰鬥時間</div></div>
    <div class="stat-box"><div class="sv">${maxSingleHit}</div><div class="sl">最高單擊傷害</div></div>
    <div class="stat-box"><div class="sv">${totalHits}</div><div class="sl">總命中次數</div></div>
  `;
  endScreen.classList.remove('hidden');
}

// Button Bindings
document.getElementById('btn-start').addEventListener('click', startGame);
document.getElementById('btn-restart').addEventListener('click', startGame);
document.getElementById('btn-restart-pause').addEventListener('click', startGame);
document.getElementById('btn-resume').addEventListener('click', () => {
  pauseScreen.classList.add('hidden');
  gameState = 'playing';
  clock.getDelta();
  requestLock();
});

// Forget held keys/buttons. Their keyup/mouseup can be missed (pause, alt-tab), and the wires are held only while
// their key/button is down: drop them too, or the player hangs on a wire that no release can let go of.
function clearPlayerInput() {
  if (!player) return;
  player.keys = {};
  player.mouseRight = false;
  player.releaseHook(0);
  player.releaseHook(1);
}

// Pointer Lock handling
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement !== canvas && gameState === 'playing') {
    gameState = 'paused';
    sound.setGasJet(false);
    clearPlayerInput();
    pauseScreen.classList.remove('hidden');
  }
});
// Window lost focus (also without pointer lock, e.g. the drag-to-look fallback): no keyup will arrive
window.addEventListener('blur', () => {
  isFallbackDragging = false;
  clearPlayerInput();
  sound.setGasJet(false);
});

// Input Events
let isFallbackDragging = false;
let lastPointerX = 0;
let lastPointerY = 0;

window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyP' || (e.code === 'Escape' && document.pointerLockElement !== canvas)) {
    if (gameState === 'playing') {
      gameState = 'paused';
      sound.setGasJet(false);
      clearPlayerInput();
      pauseScreen.classList.remove('hidden');
      return;
    } else if (gameState === 'paused') {
      pauseScreen.classList.add('hidden');
      gameState = 'playing';
      clock.getDelta();
      requestLock();
      return;
    }
  }

  if (gameState !== 'playing') return;
  player.keys[e.code] = true;

  if (e.code === 'Digit1') weapons.selectWeapon(0);
  if (e.code === 'Digit2') weapons.selectWeapon(1);
  if (e.code === 'Digit3') weapons.selectWeapon(2);
  if (e.code === 'Digit4') weapons.selectWeapon(3);

  // Dual ODM Wires: Q (left wire) and E (right wire)
  if (e.code === 'KeyQ' && !e.repeat) {
    player.shootHook(0, camera);
  }
  if (e.code === 'KeyE' && !e.repeat) {
    player.shootHook(1, camera);
  }
  if (e.code === 'KeyM') {
    sound.muted = !sound.muted;
    showToast(sound.muted ? '🔇 音效已靜音' : '🔊 音效已開啟');
  }
});

window.addEventListener('keyup', (e) => {
  if (!player) return;
  player.keys[e.code] = false;
  if (e.code === 'KeyQ') player.releaseHook(0);
  if (e.code === 'KeyE') player.releaseHook(1);
});

window.addEventListener('mousemove', (e) => {
  if (gameState !== 'playing') return;
  const sens = 0.0022;
  if (document.pointerLockElement === canvas) {
    player.yaw -= e.movementX * sens;
    player.pitch = THREE.MathUtils.clamp(player.pitch - e.movementY * sens, -1.15, 1.25);
  } else if (isFallbackDragging) {
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    player.yaw -= dx * 0.0045;
    player.pitch = THREE.MathUtils.clamp(player.pitch - dy * 0.0045, -1.15, 1.25);
  }
});

window.addEventListener('mousedown', (e) => {
  if (gameState !== 'playing') return;
  if (e.target !== canvas) return;

  if (document.pointerLockElement !== canvas) {
    requestLock();
  }

  if (e.button === 0) {
    weapons.fire(player, camera);
    isFallbackDragging = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  } else if (e.button === 2) {
    player.mouseRight = true;
    player.shootHook(1, camera);
  }
});

window.addEventListener('mouseup', (e) => {
  isFallbackDragging = false;
  if (!player) return;
  if (e.button === 2) {
    player.mouseRight = false;
    player.releaseHook(1);
  }
});

window.addEventListener('wheel', (e) => {
  if (gameState !== 'playing') return;
  const dir = Math.sign(e.deltaY);
  const next = (weapons.currentWeapon + dir + weapons.list.length) % weapons.list.length;
  weapons.selectWeapon(next);
});

window.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) composer.setSize(window.innerWidth, window.innerHeight);
});

// HUD Update
function updateHUD(dt) {
  // Boss bars
  const hpPct = (boss.hp / boss.maxHp) * 100;
  bossHpFill.style.width = `${hpPct}%`;
  bossHpText.textContent = `${Math.ceil(boss.hp)} / ${boss.maxHp}`;
  bossStaggerFill.style.width = `${(boss.stagger / boss.maxStagger) * 100}%`;

  if (boss.phase === 2 && lastBossPhase === 1) {
    lastBossPhase = 2;
    bossPhaseBadge.textContent = 'PHASE 2 眼鏡覺醒!';
    bossPhaseBadge.classList.add('phase2');
    bossAvatarWrap.classList.add('rage');
    showToast('🔥 大魔王進入第二階段！小心紅色眼鏡雷射！');
  }

  if (boss.state === 'stagger' && !lastBossStaggered) {
    lastBossStaggered = true;
    showToast('💥 大魔王失衡單膝跪地！快用鉤索飛去砍後頸！');
  } else if (boss.state !== 'stagger') {
    lastBossStaggered = false;
  }

  // Boss Action Alerts
  if (boss.state === 'stagger') {
    bossAlert.classList.remove('hidden');
    bossAlert.textContent = `⭐ 大魔王跪地硬直中！剩餘 ${boss.stateTimer.toFixed(1)}s — 直攻發光後頸！`;
  } else if (boss.state === 'telegraph') {
    bossAlert.classList.remove('hidden');
    const names = {
      stomp: '⚠️ 大魔王抬腳震地重踏！快往空中飛躍閃避！',
      sweep: '⚠️ 巨掌橫掃來襲！拉高高度或向後拉線！',
      slam: '⚠️ 雙掌重擊鎖定地面！遠離紅色警戒圈！',
      laser: '🔴 眼鏡充能中！準備橫向高速擺盪閃避死光！',
    };
    bossAlert.textContent = names[boss.attackType] || '⚠️ 大魔王即將攻擊！';
  } else if (boss.slowTimer > 0) {
    bossAlert.classList.remove('hidden');
    bossAlert.textContent = `❄️ 冰爆凍結緩速中 (${boss.slowTimer.toFixed(1)}s)`;
  } else {
    bossAlert.classList.add('hidden');
  }

  // Crosshair aim state
  const aim = player.checkAimTarget(camera);
  crosshair.classList.remove('grapple-ready', 'boss-target', 'nape-lock');
  if (aim.inRange) {
    if (aim.bossPart === 'nape') {
      crosshair.classList.add('nape-lock');
      chLabel.textContent = `後頸弱點 ${Math.round(aim.distance)}m [右鍵抓取]`;
    } else if (aim.isBoss) {
      crosshair.classList.add('boss-target');
      const partLabels = { head: '眼鏡頭部', leg: '腳踝(易倒地)', torso: '巨人軀幹', arm: '手臂', hand: '巨掌' };
      chLabel.textContent = `${partLabels[aim.bossPart] || '巨人'} ${Math.round(aim.distance)}m`;
    } else {
      crosshair.classList.add('grapple-ready');
      chLabel.textContent = `鉤索錨點 ${Math.round(aim.distance)}m`;
    }
  } else {
    chLabel.textContent = '';
  }

  // 3D-to-2D Nape Weakspot Marker (only appears when flanking behind or above the Boss so front view of face stays clean!)
  if (!boss.isDead) {
    const napePos = boss.getNapeWorldPos();
    const bossFwd = new THREE.Vector3(Math.sin(boss.yaw), 0, Math.cos(boss.yaw));
    const toCam = new THREE.Vector3().subVectors(camera.position, boss.root.position).normalize();
    const isBehindOrHigh = bossFwd.dot(toCam) < 0.25 || camera.position.y > 22 || boss.state === 'stagger';
    const proj = napePos.clone().project(camera);
    if (isBehindOrHigh && proj.z < 1 && proj.x > -1 && proj.x < 1 && proj.y > -1 && proj.y < 1) {
      napeIndicator.classList.remove('hidden');
      napeIndicator.style.left = `${(proj.x * 0.5 + 0.5) * window.innerWidth}px`;
      napeIndicator.style.top = `${(-proj.y * 0.5 + 0.5) * window.innerHeight}px`;
    } else {
      napeIndicator.classList.add('hidden');
    }
  } else {
    napeIndicator.classList.add('hidden');
  }

  // Player Vitals & Speedometer
  const spd = player.getSpeed();
  const kmh = Math.round(spd * 3.6);
  const mult = (1 + (spd * 11.5) / 135).toFixed(1);
  speedValEl.textContent = kmh;
  speedMultEl.textContent = `雙刃 x${mult}`;
  speedLines.style.opacity = Math.max(0, Math.min(0.85, (kmh - 62) / 65));

  playerHpFill.style.width = `${(player.hp / player.maxHp) * 100}%`;
  playerHpText.textContent = Math.ceil(player.hp);
  playerGasFill.style.width = `${(player.gas / player.maxGas) * 100}%`;
  playerGasText.textContent = `${Math.round(player.gas)}%`;

  if (player.hp < lastPlayerHp) {
    damageVignette.style.opacity = '1';
    setTimeout(() => { damageVignette.style.opacity = '0'; }, 260);
  }
  lastPlayerHp = player.hp;

  // Weapon slots
  for (let i = 0; i < weapons.list.length; i++) {
    const w = weapons.list[i];
    const slot = weaponSlotEls[i];
    slot.el.classList.toggle('active', weapons.currentWeapon === i);
    if (w.type === 'shield') slot.ammoEl.textContent = player.shieldInHand ? '∞' : '↺';
    else slot.ammoEl.textContent = w.maxAmmo === Infinity ? '∞' : `${weapons.ammo[i]}/${w.maxAmmo}`;
    if (w.maxAmmo !== Infinity && weapons.ammo[i] < w.maxAmmo) {
      slot.reloadEl.style.width = `${(weapons.reloadTimers[i] / w.reloadTime) * 100}%`;
    } else {
      slot.reloadEl.style.width = '100%';
    }
  }
}

// Main Animation Loop
let totalTime = 0;
function animate() {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, clock.getDelta());
  totalTime += rawDt;

  if (gameState === 'title') {
    // Dramatic orbital hero camera looking up at the 32m Giant Boss!
    const angle = totalTime * 0.22;
    const rad = 34;
    camera.position.set(
      boss.root.position.x + Math.sin(angle) * rad,
      15 + Math.sin(totalTime * 0.5) * 3,
      boss.root.position.z + Math.cos(angle) * rad
    );
    camera.lookAt(boss.root.position.x, 18, boss.root.position.z);
    boss.update(rawDt, totalTime, null, null);
    gameWorld.update(rawDt, totalTime, null);
    composer.render();
    return;
  }

  if (gameState === 'playing') {
    // Decay sakuga chromatic impact flash
    impactFlash = Math.max(0, impactFlash - rawDt * 4.5);
    if (animeFilmPass) animeFilmPass.uniforms.uImpact.value = impactFlash;

    // 48ms anime CRIT hit-stop freeze frame!
    if (hitStopTimer > 0) {
      hitStopTimer -= rawDt;
      composer.render();
      return;
    }

    // Keyboard camera turn fallback (Arrow keys)
    const keyTurn = 2.1 * rawDt;
    if (player.keys['ArrowLeft']) player.yaw += keyTurn;
    if (player.keys['ArrowRight']) player.yaw -= keyTurn;
    if (player.keys['ArrowUp']) player.pitch = THREE.MathUtils.clamp(player.pitch + keyTurn * 0.7, -1.15, 1.25);
    if (player.keys['ArrowDown']) player.pitch = THREE.MathUtils.clamp(player.pitch - keyTurn * 0.7, -1.15, 1.25);

    // Slow motion dramatic finish when Boss is dying!
    const timeScale = boss.isDead ? 0.42 : 1.0;
    const dt = rawDt * timeScale;
    elapsedPlayTime += rawDt;

    physWorld.step(1 / 60, dt, 3);
    gameWorld.update(dt, totalTime, player);
    boss.update(dt, totalTime, player, addCameraShake);
    player.update(dt, totalTime, camera, cameraShake);
    weapons.update(dt);
    vfx.update(dt);

    cameraShake = Math.max(0, cameraShake - rawDt * 2.4);
    updateHUD(rawDt);

    if (boss.isDead) {
      endDelayTimer += rawDt;
      if (endDelayTimer > 3.2) {
        finishGame(true);
      }
    } else if (player.isDead) {
      endDelayTimer += rawDt;
      if (endDelayTimer > 1.4) {
        finishGame(false);
      }
    }
  } else if (gameState === 'victory' || gameState === 'defeat') {
    const dt = rawDt * 0.5;
    vfx.update(dt);
    boss.update(dt, totalTime, player, () => {});
  }

  composer.render();
}
