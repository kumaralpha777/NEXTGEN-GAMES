// Procedural WebAudio engine for ECHOES. No external audio files: all sound is synthesized.
export class AudioEngine {
  constructor() {
    this.ctx = null; this.ready = false;
    this.musicVol = 0.7; this.sfxVol = 0.85;
    this.scene = 'menu'; this.night = 0;
    this.beepTimer = 0; this.breathTimer = 0; this.padTimer = 0; this.chordIndex = 0;
    this.windFilter = null; this.windGain = null; this.padGain = null; this.padOsc = [];
    this.muted = false;
  }
  init() {
    if (this.ready) { this.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const ctx = this.ctx;
      this.master = ctx.createGain(); this.master.gain.value = 0.85; this.master.connect(ctx.destination);
      this.musicGain = ctx.createGain(); this.musicGain.gain.value = 0.02; this.musicGain.connect(this.master);
      this.sfxGain = ctx.createGain(); this.sfxGain.gain.value = this.sfxVol * 0.8; this.sfxGain.connect(this.master);
      this.ambGain = ctx.createGain(); this.ambGain.gain.value = 0.0001; this.ambGain.connect(this.master);
      // shared noise buffer
      const len = ctx.sampleRate * 2;
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      // wind bed
      const wind = ctx.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
      this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'bandpass'; this.windFilter.frequency.value = 320; this.windFilter.Q.value = 0.7;
      this.windGain = ctx.createGain(); this.windGain.gain.value = 0.11;
      wind.connect(this.windFilter).connect(this.windGain).connect(this.ambGain); wind.start();
      // low drone pad
      this.padGain = ctx.createGain(); this.padGain.gain.value = 0.1;
      const padFilter = ctx.createBiquadFilter(); padFilter.type = 'lowpass'; padFilter.frequency.value = 420; padFilter.Q.value = 1.2;
      this.padGain.connect(padFilter).connect(this.musicGain);
      for (const f of [55, 82.41, 110, 164.8]) {
        const o = ctx.createOscillator(); o.type = f > 140 ? 'triangle' : 'sine'; o.frequency.value = f;
        const g = ctx.createGain(); g.gain.value = f > 140 ? 0.07 : 0.18; o.connect(g).connect(this.padGain); o.start();
        this.padOsc.push(o);
      }
      // slow breathing LFO on pad
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lg = ctx.createGain(); lg.gain.value = 0.045;
      lfo.connect(lg).connect(this.padGain.gain); lfo.start();
      this.ready = true;
      this.setScene(this.scene, true);
    } catch (e) { this.ready = false; }
  }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); }
  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {}); }
  setVolumes(music, sfx) {
    this.musicVol = music; this.sfxVol = sfx;
    if (!this.ready) return;
    this.setScene(this.scene, true);
  }
  setScene(scene, force) {
    if (this.scene === scene && !force) return;
    this.scene = scene;
    this.resume();
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const music = scene === 'menu' ? 0.55 : scene === 'game' ? 0.34 : 0.12;
    const amb = scene === 'game' ? 0.42 : scene === 'menu' ? 0.16 : 0.06;
    this.musicGain.gain.cancelScheduledValues(t);
    this.musicGain.gain.setTargetAtTime(music * this.musicVol, t, 0.8);
    this.ambGain.gain.cancelScheduledValues(t);
    this.ambGain.gain.setTargetAtTime(amb * this.musicVol, t, 0.6);
    this.sfxGain.gain.setTargetAtTime(this.sfxVol * 0.8, t, 0.1);
  }
  tone(freq, dur, type = 'sine', vol = 0.2, when = 0, slideTo = null, dest = null) {
    if (!this.ready) return;
    try {
      const ctx = this.ctx, t0 = ctx.currentTime + when;
      const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + Math.min(0.02, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(dest || this.sfxGain); o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) { /* audio is non-critical */ }
  }
  noise(dur, vol = 0.2, freq = 800, q = 1, type = 'lowpass', when = 0, dest = null) {
    if (!this.ready) return;
    try {
      const ctx = this.ctx, t0 = ctx.currentTime + when;
      const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      s.connect(f).connect(g).connect(dest || this.sfxGain); s.start(t0); s.stop(t0 + dur + 0.05);
    } catch (e) { /* ignore */ }
  }
  sfx(name, opts = {}) {
    if (!this.ready) return;
    const dist = opts.dist ?? 0;
    const att = dist > 0 ? Math.max(0.12, 1 - dist / 30) : 1;
    switch (name) {
      case 'ui': this.tone(620, 0.06, 'triangle', 0.11, 0, 760); break;
      case 'uiOpen': this.tone(380, 0.09, 'sine', 0.1, 0, 640); this.tone(640, 0.1, 'sine', 0.07, 0.05, 820); break;
      case 'deny': this.tone(160, 0.16, 'square', 0.08, 0, 110); break;
      case 'collect': this.tone(540, 0.09, 'triangle', 0.14, 0, 800); this.tone(800, 0.12, 'sine', 0.1, 0.06, 1150); break;
      case 'scan': this.tone(360, 0.55, 'sine', 0.1, 0, 1100); this.tone(720, 0.5, 'triangle', 0.05, 0.05, 1600); break;
      case 'scanDone': this.tone(660, 0.1, 'sine', 0.15, 0); this.tone(880, 0.1, 'sine', 0.15, 0.1); this.tone(1320, 0.22, 'sine', 0.13, 0.2); break;
      case 'drone': this.tone(880, 0.08, 'square', 0.05, 0, 990); this.tone(1175, 0.12, 'sine', 0.08, 0.09); break;
      case 'craft': this.noise(0.12, 0.12, 1800, 1.2, 'bandpass'); this.tone(320, 0.14, 'triangle', 0.13, 0.05, 480); break;
      case 'craftDone': [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.13, i * 0.09)); break;
      case 'build': this.noise(0.22, 0.25, 180, 0.8); this.tone(110, 0.25, 'sawtooth', 0.13, 0, 70); this.tone(440, 0.2, 'sine', 0.08, 0.12, 660); break;
      case 'step': this.noise(0.055, 0.075 * (opts.run ? 1.3 : 1), opts.run ? 380 : 260, 0.8); break;
      case 'jump': this.tone(240, 0.16, 'sine', 0.1, 0, 470); break;
      case 'land': this.noise(0.1, 0.16, 140, 0.7); break;
      case 'splash': this.noise(0.25, 0.12, 1200, 0.6, 'bandpass'); break;
      case 'damage': this.noise(0.2, 0.25, 480, 0.6); this.tone(150, 0.22, 'sawtooth', 0.16, 0, 62); break;
      case 'eat': this.noise(0.1, 0.1, 900, 1.5, 'bandpass'); this.tone(300, 0.1, 'triangle', 0.08, 0.06, 380); break;
      case 'drink': this.tone(280, 0.12, 'sine', 0.1, 0, 420); this.tone(340, 0.12, 'sine', 0.08, 0.13, 500); break;
      case 'heal': this.tone(440, 0.35, 'sine', 0.1, 0, 880); this.tone(660, 0.35, 'triangle', 0.06, 0.1, 1100); break;
      case 'pickup': this.tone(500, 0.07, 'square', 0.06, 0, 700); break;
      case 'mission': [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.14, i * 0.12)); this.tone(261, 0.9, 'sine', 0.1, 0.1); break;
      case 'oxygenWarn': this.tone(980, 0.1, 'square', 0.08, 0); this.tone(980, 0.1, 'square', 0.08, 0.16); break;
      case 'breath': this.noise(0.7, 0.035, 700, 0.5, 'bandpass'); break;
      case 'beacon': [220, 330, 440, 660, 880].forEach((f, i) => this.tone(f, 0.6, 'sine', 0.1, i * 0.18)); break;
      case 'terminal': this.tone(220, 0.1, 'square', 0.07, 0.1, 440); this.tone(660, 0.3, 'sine', 0.08, 0.25, 990); break;
      case 'creature_chirp': this.tone(760 + Math.random() * 180, 0.14, 'sine', 0.1 * att, 0, 1180); break;
      case 'creature_flee': this.tone(620, 0.22, 'triangle', 0.12 * att, 0, 980); break;
      case 'creature_alert': this.tone(140, 0.4, 'sawtooth', 0.14 * att, 0, 85); this.noise(0.35, 0.08 * att, 320, 1.2, 'bandpass'); break;
      case 'creature_hunt': this.tone(95, 0.35, 'sawtooth', 0.12 * att, 0, 140); break;
      case 'creature_attack': this.tone(170, 0.25, 'sawtooth', 0.2 * att, 0, 65); this.noise(0.28, 0.16 * att, 500, 0.7); break;
      case 'thunder': this.noise(1.6, 0.3, 110, 0.6); break;
      default: break;
    }
  }
  update(dt, state) {
    if (!this.ready || !state) return;
    // chime arpeggio in menu and during exploration
    this.padTimer -= dt;
    if (this.padTimer <= 0 && this.scene !== 'paused') {
      this.padTimer = this.scene === 'menu' ? 1.35 : 2.6;
      const scales = [[220, 277.2, 329.6, 415.3, 493.9], [196, 246.9, 293.7, 370, 440], [246.9, 311.1, 370, 466.2, 554.4]];
      const sc = scales[(this.chordIndex++) % scales.length];
      for (let i = 0; i < 3; i++) {
        const f = sc[(i * 2 + this.chordIndex) % sc.length] * (this.scene === 'menu' ? 1 : 1.5);
        this.tone(f, 2.3, 'sine', 0.035, i * 0.35, null, this.musicGain);
      }
    }
    if (this.scene !== 'game') return;
    const v = state.vitals;
    // breathing every few seconds
    this.breathTimer -= dt;
    if (this.breathTimer <= 0) {
      const rate = v.oxygen < 25 ? 1.3 : 3.6;
      this.breathTimer = rate;
      this.noise(rate * 0.22, v.oxygen < 25 ? 0.06 : 0.028, v.oxygen < 25 ? 980 : 640, 0.6, 'bandpass');
    }
    // oxygen warning
    if (v.oxygen < 25) {
      this.beepTimer -= dt;
      if (this.beepTimer <= 0) { this.beepTimer = 1.8; this.sfx('oxygenWarn'); }
    } else this.beepTimer = 0;
    // wind strength varies with weather and night
    if (this.windFilter) {
      const base = state.weather === 'dust' ? 520 : state.weather === 'rain' ? 700 : 300 + this.night * 80;
      this.windFilter.frequency.setTargetAtTime(base + Math.sin(performance.now() * 0.0004) * 110, this.ctx.currentTime, 0.8);
      this.windGain.gain.setTargetAtTime(state.weather === 'clear' ? 0.11 : 0.2, this.ctx.currentTime, 0.8);
    }
  }
}
