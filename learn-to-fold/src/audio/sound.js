// All sound is made here with the Web Audio API: shaped noise for paper, plucked strings for music.

const NOTE = (n) => 440 * 2 ** ((n - 69) / 12);

export class Sound {
  constructor() { this.levels = { master: 0.8, music: 0.5, sfx: 0.9 }; this.ctx = null; this.mood = null; }

  /** Browsers only allow sound after a click or key press. */
  wake() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    try { this.ctx = new C(); } catch { return; }
    const c = this.ctx;
    this.master = c.createGain(); this.music = c.createGain(); this.sfx = c.createGain();
    const comp = c.createDynamicsCompressor();
    this.music.connect(this.master); this.sfx.connect(this.master);
    this.master.connect(comp).connect(c.destination);
    const len = c.sampleRate * 2;
    this.noise = c.createBuffer(1, len, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.setLevels(this.levels);
    if (this.mood) { const m = this.mood; this.mood = null; this.play(m); }
  }

  setLevels(l) {
    this.levels = { ...this.levels, ...l };
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.levels.master, t, 0.03);
    this.music.gain.setTargetAtTime(this.levels.music * 0.5, t, 0.05);
    this.sfx.gain.setTargetAtTime(this.levels.sfx, t, 0.03);
  }

  /** One burst of filtered noise: the basis of every paper sound. */
  puff({ at = 0, dur = 0.1, freq = 3000, q = 0.8, gain = 0.3, type = 'bandpass', slide = 1, attack = 0.004 } = {}) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + at;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise;
    f.type = type; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(Math.max(60, freq * slide), t + dur); f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.sfx);
    s.start(t, Math.random() * 1.5, dur + 0.05);
  }

  pluck(note, { at = 0, gain = 0.2, dur = 1.1, out = this.sfx, tone = 'triangle' } = {}) {
    if (!this.ctx) return;
    const c = this.ctx, t = Math.max(c.currentTime, at > 1e3 ? at : c.currentTime + at);
    const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    o.type = tone; o.frequency.value = NOTE(note); o2.type = 'sine'; o2.frequency.value = NOTE(note) * 3.01;
    const g2 = c.createGain(); g2.gain.value = 0.16;
    f.type = 'lowpass'; f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(700, t + dur * 0.6);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); o2.connect(g2).connect(f); f.connect(g).connect(out);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  // ---- paper
  lift() { this.puff({ dur: 0.12, freq: 2400, gain: 0.1, slide: 1.6 }); }
  rustle(k = 1) { for (let i = 0; i < 4; i++) this.puff({ at: i * 0.03 + Math.random() * 0.02, dur: 0.05 + Math.random() * 0.06, freq: 2200 + Math.random() * 3800, gain: 0.07 * k, q: 1.4 }); }
  crease(k = 1) {
    this.puff({ dur: 0.16, freq: 1500, slide: 2.6, gain: 0.3 * k, q: 0.9 });
    for (let i = 0; i < 7; i++) this.puff({ at: 0.03 + i * 0.016, dur: 0.018, freq: 3600 + Math.random() * 3200, gain: 0.16 * k, q: 3 });
    this.puff({ at: 0.13, dur: 0.09, freq: 420, gain: 0.35 * k, type: 'lowpass' });
  }
  rub(k = 1) { this.puff({ dur: 0.09, freq: 4200 + Math.random() * 1400, gain: 0.13 * k, q: 1.6, attack: 0.02 }); }
  unfold() { this.rustle(1.6); this.puff({ dur: 0.22, freq: 2600, slide: 0.6, gain: 0.16 }); }
  turn() { this.puff({ dur: 0.28, freq: 900, slide: 3, gain: 0.16, q: 0.6 }); this.rustle(0.8); }
  tap() { this.puff({ dur: 0.035, freq: 1900, gain: 0.3, q: 1.2 }); this.puff({ dur: 0.07, freq: 300, gain: 0.3, type: 'lowpass' }); }
  hover() { this.puff({ dur: 0.03, freq: 5200, gain: 0.035, q: 2 }); }
  page() { this.puff({ dur: 0.34, freq: 1300, slide: 3.2, gain: 0.2, q: 0.5, attack: 0.1 }); }
  stamp() { this.puff({ dur: 0.1, freq: 240, gain: 0.8, type: 'lowpass' }); this.puff({ dur: 0.04, freq: 2200, gain: 0.25 }); }
  scribble() { for (let i = 0; i < 6; i++) this.puff({ at: i * 0.06, dur: 0.05, freq: 3000 + (i % 2) * 900, gain: 0.07, q: 3, attack: 0.015 }); }
  nope() { this.pluck(52, { gain: 0.16, dur: 0.25 }); this.pluck(51, { at: 0.09, gain: 0.16, dur: 0.3 }); }
  // ---- flight
  launch(p = 1) { this.puff({ dur: 0.42, freq: 500, slide: 5, gain: 0.35 * p + 0.1, q: 0.6, attack: 0.03 }); this.rustle(1); }
  star(n = 0) { const s = [76, 78, 81, 83, 85, 88, 90]; this.pluck(s[n % 7], { gain: 0.16, dur: 0.5 }); this.pluck(s[n % 7] + 12, { at: 0.05, gain: 0.07, dur: 0.4 }); }
  hit(v = 3) { this.puff({ dur: 0.12, freq: 700, gain: Math.min(0.7, 0.2 + v * 0.05), type: 'lowpass' }); this.crease(Math.min(1, v * 0.1)); }
  leaves() { this.puff({ dur: 0.09, freq: 4800, gain: 0.06, q: 0.8 }); }
  land(v = 2) { this.puff({ dur: 0.3, freq: 1600, slide: 0.35, gain: 0.25, q: 0.5 }); if (v > 3) this.crease(0.7); }
  cash() { [79, 83, 86, 91].forEach((n, i) => this.pluck(n, { at: i * 0.07, gain: 0.14, dur: 0.6 })); }
  fanfare() { [67, 71, 74, 79, 83, 86].forEach((n, i) => this.pluck(n, { at: i * 0.1, gain: 0.18, dur: 1 })); }

  /** A booster at work. Call every frame with its id, or null for silence. */
  thrust(id) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    const K = { balloon: [150, 0.05, 1500, 0.12, 31], prop: [84, 0.07, 700, 0.05, 27], duster: [60, 0, 6200, 0.16, 11], fizz: [70, 0.05, 900, 0.34, 19] }[id];
    if (!this.jet) {
      if (!K) return;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), ng = c.createGain(), o = c.createOscillator(), lp = c.createBiquadFilter(), og = c.createGain(), trem = c.createGain(), lfo = c.createOscillator(), depth = c.createGain();
      s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 0.6; ng.gain.value = og.gain.value = 0;
      o.type = 'sawtooth'; lp.type = 'lowpass'; lp.frequency.value = 900; depth.gain.value = 0.35; trem.gain.value = 0.65;
      s.connect(f).connect(ng).connect(trem); o.connect(lp).connect(og).connect(trem); lfo.connect(depth).connect(trem.gain); trem.connect(this.sfx);
      s.start(); o.start(); lfo.start();
      this.jet = { f, ng, o, og, lfo };
    }
    const J = this.jet;
    if (K) { J.o.frequency.setTargetAtTime(K[0], t, 0.02); J.f.frequency.setTargetAtTime(K[2], t, 0.02); J.lfo.frequency.setTargetAtTime(K[4], t, 0.02); }
    J.og.gain.setTargetAtTime(K?.[1] ?? 0, t, K ? 0.02 : 0.06); J.ng.gain.setTargetAtTime(K?.[3] ?? 0, t, K ? 0.02 : 0.06);
  }
  boost(id) {
    if (id === 'spring') { this.tap(); [64, 71, 76].forEach((n, i) => this.pluck(n, { at: i * 0.028, gain: 0.17, dur: 0.24 })); return; }
    if (id === 'fizz') { this.puff({ dur: 0.3, freq: 160, gain: 0.9, type: 'lowpass' }); this.puff({ dur: 0.1, freq: 2600, gain: 0.35 }); return; }
    this.puff({ dur: 0.16, freq: 1200, slide: 2, gain: 0.2 });
  }
  spent(id) { if (id === 'balloon') this.puff({ dur: 0.3, freq: 900, slide: 0.3, gain: 0.2, q: 3 }); else if (id === 'prop') [0, 0.07, 0.16].forEach((at) => this.puff({ at, dur: 0.03, freq: 1500, gain: 0.14, q: 2 })); }

  /** Air over the wings. Call every frame while flying; speed 0 silences it. */
  air(speed, flutter = 0) {
    if (!this.ctx) return;
    const c = this.ctx;
    if (!this.wind) {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), trem = c.createGain(), lfo = c.createOscillator(), depth = c.createGain();
      s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 0.7; g.gain.value = 0;
      lfo.frequency.value = 26; lfo.connect(depth).connect(trem.gain); depth.gain.value = 0;
      s.connect(f).connect(trem).connect(g).connect(this.sfx); s.start(); lfo.start();
      this.wind = { f, g, depth };
    }
    const t = c.currentTime;
    this.wind.g.gain.setTargetAtTime(Math.min(0.16, speed * 0.0062), t, 0.08);
    this.wind.f.frequency.setTargetAtTime(260 + speed * 62, t, 0.1);
    this.wind.depth.gain.setTargetAtTime(Math.min(0.9, flutter * 3), t, 0.05);
  }

  // ---- music: a small plucked tune that wanders over four chords, with a brushed-paper beat
  play(mood) {
    if (this.mood === mood) return;
    this.mood = mood;
    clearInterval(this.timer);
    if (!this.ctx || !mood) return;
    const M = {
      menu: { bpm: 92, chords: [[55, 59, 62, 67], [52, 55, 59, 64], [48, 52, 55, 60], [50, 54, 57, 62]], dense: 0.55, brush: 0.05 },
      bench: { bpm: 76, chords: [[48, 55, 59, 64], [45, 52, 55, 60], [53, 57, 60, 64], [43, 50, 55, 59]], dense: 0.38, brush: 0.02 },
      flight: { bpm: 112, chords: [[55, 62, 67, 71], [60, 64, 67, 72], [52, 59, 64, 67], [50, 57, 62, 66]], dense: 0.62, brush: 0.07 },
    }[mood];
    let beat = 0, next = this.ctx.currentTime + 0.1, last = 2;
    const step = 60 / M.bpm / 2;
    this.timer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') { next = (this.ctx?.currentTime ?? 0) + 0.1; return; }
      if (next < this.ctx.currentTime) next = this.ctx.currentTime + 0.05;
      while (next < this.ctx.currentTime + 0.25) {
        const bar = Math.floor(beat / 8) % 4, ch = M.chords[bar], k = beat % 8, at = next - this.ctx.currentTime;
        if (k === 0) this.pluck(ch[0] - 12, { at, gain: 0.26, dur: 1.8, out: this.music });
        if (k === 4) this.pluck(ch[1] - 12, { at, gain: 0.16, dur: 1.2, out: this.music });
        if (Math.random() < (k % 2 ? M.dense * 0.7 : M.dense + 0.25)) {
          last = Math.max(0, Math.min(7, last + Math.round((Math.random() - 0.5) * 4)));
          this.pluck(ch[last % 4] + 12 + (last > 3 ? 12 : 0), { at, gain: 0.13, dur: 0.9, out: this.music });
        }
        if (M.brush && k % 2 === 0 && this.levels.music > 0) this.puff({ at, dur: k % 4 === 2 ? 0.07 : 0.03, freq: 6200, gain: M.brush * this.levels.music, q: 0.7 });
        next += step; beat++;
      }
    }, 60);
  }
}
