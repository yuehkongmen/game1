// Phone browser chrome.
// 1) Keep the page from zooming: a stray pinch or a double-tap used to blow the whole page up, so the HUD and
//    the thumb buttons ended up off-screen.
// 2) iPhone Safari has no full-screen API, but its toolbar folds away when the page scrolls. Before a battle we
//    ask for one swipe up, which scrolls the (fixed) game page a little and gives the game the whole screen.
import { isStandalone, fullscreenSupported } from './touch.js';

const params = new URLSearchParams(location.search);
const FORCE = params.get('bars') === '1'; // test hook: pretend the browser bars are showing

let tallest = 0; // tallest landscape window seen (bars folded away)
let skipped = false; // player tapped 略過 this session
let overlay = null;
let pending = null;
let swipeEnabled = false;
let forcedShowing = FORCE;

function landscape() {
  return window.innerWidth > window.innerHeight;
}

// true when the browser's own bars are taking a noticeable bite out of the screen
export function barsShowing() {
  if (!landscape()) return false;
  if (FORCE) return forcedShowing;
  const h = window.innerHeight;
  tallest = Math.max(tallest, h);
  const full = Math.min(screen.width, screen.height) || h;
  if (h >= full * 0.9) return false;
  if (tallest > h + 30) return true;
  return h < full * 0.86;
}

function buildOverlay() {
  const el = document.createElement('div');
  el.id = 'swipe-fs';
  el.className = 'hidden';
  el.innerHTML = `
    <div class="sf-card">
      <div class="sf-arrow">⬆</div>
      <div class="sf-title">向上滑動，隱藏網址列</div>
      <div class="sf-sub">讓遊戲畫面用滿整個螢幕</div>
      <div class="sf-tip">想要真正全螢幕：分享 → 「加入主畫面」，從主畫面圖示開啟</div>
      <button type="button" class="sf-skip">略過</button>
    </div>`;
  document.body.appendChild(el);
  el.querySelector('.sf-skip').addEventListener('click', () => {
    skipped = true;
    finish();
  });
  return el;
}

function finish() {
  if (!overlay || overlay.classList.contains('hidden')) return;
  overlay.classList.add('hidden');
  const cb = pending;
  pending = null;
  // let the toolbar finish folding away before the game sizes itself
  if (cb) setTimeout(cb, 380);
}

function onScroll() {
  if (window.scrollY > 24) {
    forcedShowing = false;
    finish();
  }
}

// Run cb now, or after the player has swiped the toolbar away (iPhone Safari with its bars showing).
export function ensureRoom(cb) {
  if (!swipeEnabled || skipped || !barsShowing()) {
    cb();
    return;
  }
  if (!overlay) overlay = buildOverlay();
  pending = cb;
  window.scrollTo(0, 0);
  overlay.classList.remove('hidden');
}

// ---- zoom guard ----
function zoomed() {
  const vv = window.visualViewport;
  return !!vv && vv.scale > 1.02;
}

function setupZoomGuard() {
  // Safari's pinch: blocked unless the page is already zoomed (then the player may pinch back out)
  const stop = (e) => {
    if (!zoomed()) e.preventDefault();
  };
  for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, stop, { passive: false });

  const vv = window.visualViewport;
  if (!vv) return;
  const meta = document.querySelector('meta[name="viewport"]');
  const base = meta ? meta.getAttribute('content') : '';
  const alt = base.replace('initial-scale=1.0', 'initial-scale=1');
  let note = null;
  let flip = false;
  let timer = 0;
  const showNote = (on) => {
    document.documentElement.classList.toggle('zoomed', on);
    if (on && !note) {
      note = document.createElement('div');
      note.id = 'zoom-note';
      note.textContent = '畫面被放大了：請用兩指捏合縮回原本大小';
      document.body.appendChild(note);
    }
    if (note) note.classList.toggle('hidden', !on);
    if (on) place();
  };
  // fixed elements zoom with the page, so pin the note to the visible part at its normal size
  const place = () => {
    if (!note || note.classList.contains('hidden')) return;
    const s = vv.scale || 1;
    note.style.transform = `translate(${vv.offsetLeft + vv.width / 2}px, ${vv.offsetTop + 8 / s}px) translateX(-50%) scale(${1 / s})`;
  };
  vv.addEventListener('scroll', place);
  const check = () => {
    clearTimeout(timer);
    if (!zoomed()) {
      showNote(false);
      return;
    }
    // rewriting the viewport tag makes Safari re-apply scale 1; if it doesn't, ask the player to pinch out
    timer = setTimeout(() => {
      if (meta && base) {
        flip = !flip;
        meta.setAttribute('content', flip && alt !== base ? alt : base);
      }
      setTimeout(() => showNote(zoomed()), 450);
    }, 200);
  };
  vv.addEventListener('resize', check);
  window.addEventListener('orientationchange', () => setTimeout(check, 400));
  check();
}

export function setupViewport({ touch }) {
  if (!touch) return;
  setupZoomGuard();
  // iPhone (no full-screen API) in a browser tab: let a swipe fold the toolbar away
  swipeEnabled = FORCE || (!isStandalone() && !fullscreenSupported());
  if (swipeEnabled) {
    document.documentElement.classList.add('swipe-fs');
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  window.addEventListener('resize', () => barsShowing());
  barsShowing();
}
