// On-screen controls for phones / tablets: floating move stick on the left, drag anywhere else to look,
// thumb buttons on the right. Uses Pointer Events, so every finger is tracked on its own.

export function detectTouchMode() {
  const q = new URLSearchParams(location.search).get('touch');
  if (q === '1') return true;
  if (q === '0') return false;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  return !!coarse || (navigator.maxTouchPoints > 0 && !(window.matchMedia && window.matchMedia('(pointer: fine)').matches));
}

// launched from a home-screen icon (no browser bars)
export function isStandalone() {
  const mm = (q) => window.matchMedia && window.matchMedia(q).matches;
  return mm('(display-mode: fullscreen)') || mm('(display-mode: standalone)') || navigator.standalone === true;
}

export function fullscreenSupported() {
  const de = document.documentElement;
  return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled) && !!(de.requestFullscreen || de.webkitRequestFullscreen);
}

export function isFullscreen() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}

// full screen + landscape lock where the browser allows it (Android Chrome, iPad); a no-op elsewhere
export function enterFullscreen() {
  if (isFullscreen() || !fullscreenSupported()) return;
  const de = document.documentElement;
  const req = de.requestFullscreen ? de.requestFullscreen({ navigationUI: 'hide' }) : de.webkitRequestFullscreen();
  Promise.resolve(req)
    .then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'))
    .catch(() => {});
}

export function toggleFullscreen() {
  if (isFullscreen()) {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) Promise.resolve(exit.call(document)).catch(() => {});
  } else {
    enterFullscreen();
  }
}

const STICK_RADIUS = 58;
const LOOK_SENS = 0.0058;

export class TouchControls {
  // h: { move(x, y), look(dx, dy), attack(down), jump(down), hook(slot, down), shift(down), pause(), book(), view() }
  constructor(parent, h) {
    this.h = h;
    this.joyId = null;
    this.lookId = null;
    this.joyOrigin = { x: 0, y: 0 };
    this.lastLook = { x: 0, y: 0 };

    const root = document.createElement('div');
    root.id = 'touch-ui';
    root.innerHTML = `
      <div class="t-zone"></div>
      <div class="t-joy hidden"><div class="t-knob"></div></div>
      <div class="t-joy-hint">左半邊拖曳移動<br>右半邊拖曳轉視角</div>
      <button class="tbtn t-attack" data-act="attack"><span class="ti">⚔️</span><span class="tl">攻擊</span></button>
      <button class="tbtn t-jump" data-act="jump"><span class="ti">⇧</span><span class="tl">跳 / 噴射</span></button>
      <button class="tbtn t-shift" data-act="shift"><span class="ti">»</span><span class="tl">瞬步</span></button>
      <button class="tbtn t-shield" data-act="shield"><span class="ti">🛡️</span><span class="tl">護盾</span></button>
      <button class="tbtn t-hookL" data-act="hookL"><span class="ti">↖</span><span class="tl">左鉤</span></button>
      <button class="tbtn t-hookR" data-act="hookR"><span class="ti">↗</span><span class="tl">右鉤</span></button>
      <div class="t-top">
        <button class="tsm t-fs" data-act="fullscreen" aria-label="全螢幕">⛶</button>
        <button class="tsm t-tier" data-act="tier" aria-label="法術階級">Ⅰ</button>
        <button class="tsm" data-act="view" aria-label="切換視角">🎥</button>
        <button class="tsm" data-act="book" aria-label="法術書">📖</button>
        <button class="tsm" data-act="pause" aria-label="暫停">⏸</button>
      </div>
    `;
    parent.appendChild(root);
    this.root = root;
    this.zone = root.querySelector('.t-zone');
    this.joy = root.querySelector('.t-joy');
    this.knob = root.querySelector('.t-knob');
    this.hint = root.querySelector('.t-joy-hint');
    this.attackBtn = root.querySelector('.t-attack');

    this._bindZone();
    this._bindHold('attack', (down) => h.attack(down), true);
    this._bindHold('jump', (down) => h.jump(down));
    this._bindHold('shift', (down) => h.shift(down));
    this._bindHold('hookL', (down) => h.hook(0, down));
    this._bindHold('hookR', (down) => h.hook(1, down));
    this._bindTap('pause', () => h.pause());
    this._bindTap('book', () => h.book());
    this._bindTap('view', () => h.view());
    this._bindTap('fullscreen', () => h.fullscreen());
    this._bindHold('shield', (down) => h.shield(down));
    this._bindTap('tier', () => h.tier());
    // iPhone Safari has no page full screen: the button only shows where it can work
    if (!fullscreenSupported() || isStandalone()) root.querySelector('.t-fs').classList.add('hidden');
  }

  setAttackLabel(icon, label, color) {
    this.attackBtn.querySelector('.ti').textContent = icon;
    this.attackBtn.querySelector('.tl').textContent = label;
    this.attackBtn.style.setProperty('--t-color', color || '#52e5ff');
  }

  // the Shift button reels in while a wire is attached and dashes otherwise
  setShiftLabel(hooked) {
    if (this._hooked === hooked) return;
    this._hooked = hooked;
    const btn = this.root.querySelector('.t-shift');
    btn.querySelector('.tl').textContent = hooked ? '捲線' : '瞬步';
    btn.querySelector('.ti').textContent = hooked ? '⟲' : '»';
  }

  // 星見魔導士: jump = fly, Shift = boost, the right wire button fires the star beam (CSS hides the rest)
  setMageMode(on) {
    this.mageMode = on;
    const set = (sel, icon, label) => {
      const b = this.root.querySelector(sel);
      b.querySelector('.ti').textContent = icon;
      b.querySelector('.tl').textContent = label;
    };
    set('.t-jump', on ? '✦' : '⇧', on ? '飛行' : '跳 / 噴射');
    set('.t-hookR', on ? '🌠' : '↗', on ? '光束' : '右鉤');
    this._hooked = undefined;
    if (on) set('.t-shift', '»', '加速');
    else this.setShiftLabel(false);
  }

  setTier(name) {
    const b = this.root.querySelector('.t-tier');
    if (b.textContent !== name) b.textContent = name;
  }

  setCharge(level) {
    this.attackBtn.style.setProperty('--t-charge', `${Math.round(level * 360)}deg`);
    this.attackBtn.classList.toggle('charging', level > 0);
  }

  // drop every held finger (pause, blur, game over)
  reset() {
    this.joyId = null;
    this.lookId = null;
    this.joy.classList.add('hidden');
    this.h.move(0, 0);
    for (const b of this.root.querySelectorAll('.tbtn.down')) b.classList.remove('down');
  }

  _bindZone() {
    const z = this.zone;
    z.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const leftSide = e.clientX < window.innerWidth * 0.42;
      if (leftSide && this.joyId === null) {
        this.joyId = e.pointerId;
        this.joyOrigin = { x: e.clientX, y: e.clientY };
        this.joy.style.left = `${e.clientX}px`;
        this.joy.style.top = `${e.clientY}px`;
        this.knob.style.transform = 'translate(-50%, -50%)';
        this.joy.classList.remove('hidden');
        this.hint.classList.add('gone');
      } else if (this.lookId === null) {
        this.lookId = e.pointerId;
        this.lastLook = { x: e.clientX, y: e.clientY };
        this.hint.classList.add('gone');
      } else {
        return;
      }
      try { z.setPointerCapture(e.pointerId); } catch { /* old browsers */ }
    });
    z.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.joyId) {
        let dx = e.clientX - this.joyOrigin.x;
        let dy = e.clientY - this.joyOrigin.y;
        const d = Math.hypot(dx, dy);
        if (d > STICK_RADIUS) {
          dx *= STICK_RADIUS / d;
          dy *= STICK_RADIUS / d;
        }
        this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
        this.h.move(dx / STICK_RADIUS, -dy / STICK_RADIUS);
      } else if (e.pointerId === this.lookId) {
        this.h.look((e.clientX - this.lastLook.x) * LOOK_SENS, (e.clientY - this.lastLook.y) * LOOK_SENS);
        this.lastLook = { x: e.clientX, y: e.clientY };
      }
    });
    const end = (e) => {
      if (e.pointerId === this.joyId) {
        this.joyId = null;
        this.joy.classList.add('hidden');
        this.h.move(0, 0);
      } else if (e.pointerId === this.lookId) {
        this.lookId = null;
      }
    };
    z.addEventListener('pointerup', end);
    z.addEventListener('pointercancel', end);
  }

  // held buttons; the attack button also steers the camera while the thumb slides on it
  _bindHold(act, cb, dragLooks = false) {
    const btn = this.root.querySelector(`[data-act="${act}"]`);
    let id = null;
    let last = null;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (id !== null) return;
      id = e.pointerId;
      last = { x: e.clientX, y: e.clientY };
      try { btn.setPointerCapture(e.pointerId); } catch { /* old browsers */ }
      btn.classList.add('down');
      cb(true);
    });
    if (dragLooks) {
      btn.addEventListener('pointermove', (e) => {
        if (e.pointerId !== id) return;
        this.h.look((e.clientX - last.x) * LOOK_SENS, (e.clientY - last.y) * LOOK_SENS);
        last = { x: e.clientX, y: e.clientY };
      });
    }
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      btn.classList.remove('down');
      cb(false);
    };
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointercancel', end);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _bindTap(act, cb) {
    const btn = this.root.querySelector(`[data-act="${act}"]`);
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      cb();
    });
  }
}
