// Procedural Web Audio API Sound Synthesizer (no external audio assets needed)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.gasNode = null;
    this.gasGain = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
  }

  _noiseBuffer(duration = 1.0) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  playGrappleShoot() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    // Metallic clank + high speed wire zip
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(2400, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.2);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.23);

    // Pressurized puff
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.2);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3200, now);
    filter.Q.value = 1.4;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.16, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    src.connect(filter).connect(nGain).connect(this.ctx.destination);
    src.start(now);
  }

  playGrappleAttach() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1600, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.07);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  setGasJet(active) {
    if (!this.ctx || this.muted) return;
    if (active) {
      if (!this.gasNode) {
        const src = this.ctx.createBufferSource();
        src.buffer = this._noiseBuffer(1.5);
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1800;
        filter.Q.value = 0.7;
        const gain = this.ctx.createGain();
        gain.gain.value = 0.001;
        src.connect(filter).connect(gain).connect(this.ctx.destination);
        src.start();
        this.gasNode = src;
        this.gasGain = gain;
      }
      this.gasGain.gain.setTargetAtTime(0.11, this.ctx.currentTime, 0.04);
    } else if (this.gasGain) {
      this.gasGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
    }
  }

  playBladeSlash(speedRatio = 0.5) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    // Sharp metallic whoosh
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.24);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900 + speedRatio * 1200, now);
    filter.frequency.exponentialRampToValueAtTime(3400, now + 0.09);
    filter.frequency.exponentialRampToValueAtTime(600, now + 0.22);
    filter.Q.value = 2.0;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(now);

    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2200 + speedRatio * 900, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
    oGain.gain.setValueAtTime(0.08, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(oGain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  playHit(isCrit = false) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = isCrit ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(isCrit ? 620 : 280, now);
    osc.frequency.exponentialRampToValueAtTime(isCrit ? 90 : 70, now + (isCrit ? 0.25 : 0.12));
    gain.gain.setValueAtTime(isCrit ? 0.34 : 0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (isCrit ? 0.26 : 0.13));
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + (isCrit ? 0.28 : 0.14));

    if (isCrit) {
      // Dramatic high-pitch critical chime
      const chime = this.ctx.createOscillator();
      const cg = this.ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(1320, now);
      chime.frequency.exponentialRampToValueAtTime(1980, now + 0.16);
      cg.gain.setValueAtTime(0.18, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      chime.connect(cg).connect(this.ctx.destination);
      chime.start(now);
      chime.stop(now + 0.24);
    }
  }

  playRocketLaunch() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.45);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(450, now + 0.42);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(now);

    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.3);
    og.gain.setValueAtTime(0.12, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(og).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.33);
  }

  playBeep(freq = 1200) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playExplosion(scale = 1.0) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.55 * scale;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(dur);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(60, now + dur);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(Math.min(0.45, 0.32 * scale), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(now);

    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(120, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + dur);
    sg.gain.setValueAtTime(Math.min(0.45, 0.35 * scale), now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + dur);
    sub.connect(sg).connect(this.ctx.destination);
    sub.start(now);
    sub.stop(now + dur + 0.02);
  }

  playCannonFire() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(180, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.32);
    sg.gain.setValueAtTime(0.4, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    sub.connect(sg).connect(this.ctx.destination);
    sub.start(now);
    sub.stop(now + 0.36);

    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.28);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 700;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.28, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    src.connect(filter).connect(ng).connect(this.ctx.destination);
    src.start(now);
  }

  playIceBurst() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [1400, 2100, 2850, 3400].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.03);
      osc.frequency.exponentialRampToValueAtTime(f * 0.65, now + 0.4 + idx * 0.03);
      g.gain.setValueAtTime(0.1, now + idx * 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45 + idx * 0.03);
      osc.connect(g).connect(this.ctx.destination);
      osc.start(now + idx * 0.03);
      osc.stop(now + 0.48 + idx * 0.03);
    });
  }

  playBossStomp() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(85, now);
    osc.frequency.exponentialRampToValueAtTime(22, now + 0.55);
    g.gain.setValueAtTime(0.48, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  playBossRoar() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc2.type = 'square';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(92, now + 0.9);
    osc2.frequency.setValueAtTime(145, now);
    osc2.frequency.linearRampToValueAtTime(86, now + 0.9);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(650, now);
    filter.frequency.linearRampToValueAtTime(220, now + 0.95);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(g).connect(this.ctx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.05);
    osc2.stop(now + 1.05);
  }

  playLaserHum() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.linearRampToValueAtTime(480, now + 0.35);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  playPlayerHurt() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.28);
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  // ---- Magic (Small Magic style spells) ----
  _tone(type, f0, f1, dur, vol, delay = 0) {
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(f1, now + dur);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  _noiseBurst(dur, freq, q, vol, type = 'bandpass', delay = 0) {
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(dur);
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter).connect(g).connect(this.ctx.destination);
    src.start(now);
  }

  // bright little chime arpeggio (star bolts, spell ready)
  playSparkle(pitch = 1) {
    if (!this.ctx || this.muted) return;
    [1318.5, 1760, 2349.3].forEach((f, i) => this._tone('triangle', f * pitch, f * pitch * 1.02, 0.16, 0.07, i * 0.035));
  }

  playFireCast(scale = 1) {
    if (!this.ctx || this.muted) return;
    this._noiseBurst(0.32 * scale, 700, 0.8, 0.2);
    this._tone('sawtooth', 220, 90, 0.28 * scale, 0.08);
  }

  playThunder(scale = 1) {
    if (!this.ctx || this.muted) return;
    this._noiseBurst(0.12, 5200, 0.6, 0.3, 'highpass');
    this._noiseBurst(0.9 * scale, 260, 0.5, 0.42, 'lowpass', 0.03);
    this._tone('square', 180, 40, 0.5, 0.08, 0.02);
  }

  playWhoosh(up = false) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.5);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.1;
    filter.frequency.setValueAtTime(up ? 400 : 1600, now);
    filter.frequency.exponentialRampToValueAtTime(up ? 2600 : 500, now + 0.42);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.24, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    src.connect(filter).connect(g).connect(this.ctx.destination);
    src.start(now);
  }

  playHeal() {
    if (!this.ctx || this.muted) return;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this._tone('sine', f, f, 0.42, 0.08, i * 0.07));
  }

  // soft rising hum while a spell is held; level 0..1
  playChargeTick(level) {
    if (!this.ctx || this.muted) return;
    this._tone('sine', 300 + level * 600, 320 + level * 640, 0.09, 0.035);
  }

  playVictory() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = n;
      g.gain.setValueAtTime(0.16, now + i * 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.55);
      osc.connect(g).connect(this.ctx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.58);
    });
  }
}

export const sound = new SoundEngine();
