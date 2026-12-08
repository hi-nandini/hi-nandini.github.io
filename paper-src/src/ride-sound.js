// The ride's sound: a cartoon steam train and a felt-piano score, all synthesised (no samples).
// - chuffs: "choo-choo" exhaust beats locked to the wheels (four to a turn, the first leaning hardest), so the train
//   chugs slowly out of a station, rattles along at speed and sighs to a stop;
// - rail joints: a soft "ta-tak" every rail length at speed;
// - the whistle: three chime pipes in a mellow minor chord, scooping up into pitch with a breath of steam ("whoo-hoo");
// - brakes: a hiss of steam when she draws up; a station chime (ding-dong) at a new chapter;
// - the paper: the kit's own flaps when cards rise (paper-sound.js);
// - the score: a slow, warm felt piano in a pentatonic (Bhupali) mood, well under the train (paper-music.js).
import { PaperSound } from 'papercraft/lib/paper-sound.js';
import { FeltPianoPlayer, scheduleWarmBell, makeHallIR } from 'papercraft/lib/paper-music.js';

// 8 bars, 4/4: C, Am, F, G, C, Am, Dm, G. Melody on Sa Re Ga Pa Dha (C D E G A), an octave low and soft.
const SCORE = {
  bpm: 78, gain: 0.34, wet: 0.36, reverbDuration: 2.6, seed: 23, chordVel: 0.1, bassVel: 0.17, melodyVel: 0.2,
  bars: [
    { chord: [48, 52, 55], bass: [[0, 36], [2, 43, 0.12]], melody: [[0, 64], [1.5, 62], [3, 60]] },
    { chord: [45, 48, 52], bass: [[0, 33], [2, 40, 0.12]], melody: [[0, 62], [1, 64], [2, 67], [3.5, 64, 0.14]] },
    { chord: [45, 48, 53], bass: [[0, 29], [2, 36, 0.12]], melody: [[0, 69], [1.5, 67], [3, 64]] },
    { chord: [47, 50, 55], bass: [[0, 31], [2, 38, 0.12]], melody: [[0, 62, 0.17], [2, 67, 0.15]] },
    { chord: [48, 52, 55], bass: [[0, 36], [2, 43, 0.12]], melody: [[0, 60], [1, 62], [1.5, 64], [3, 67]] },
    { chord: [45, 48, 52], bass: [[0, 33], [2, 40, 0.12]], melody: [[0, 69], [1.5, 67], [2, 64, 0.15], [3, 62]] },
    { chord: [45, 50, 53], bass: [[0, 38], [2, 45, 0.12]], melody: [[0, 64], [1, 62], [2, 60], [3, 62, 0.15]] },
    { chord: [47, 50, 55], bass: [[0, 31], [2, 38, 0.12]], melody: [[0, 60, 0.15], [2.5, 55, 0.12]] },
  ],
};

export class RideSound {
  constructor(offline = null) { this.on = false; this.ctx = null; this.phase = 0; this.joint = 0; this.lastWhistle = -9; this.offline = offline; }
  /** Inside a gesture. (An OfflineAudioContext, for a render to check the levels: the train only, no paper or piano.) */
  unlock() {
    if (!this.paper && !this.offline) this.paper = new PaperSound();
    const ctx = this.offline || this.paper.unlock();
    if (!this.ctx) {
      this.ctx = ctx;
      const sr = ctx.sampleRate, n = sr * 2, b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
      let s = 0x2545f491; for (let i = 0; i < n; i++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; d[i] = (s | 0) / 2147483648; }
      this.noise = b;
      this.master = ctx.createGain(); this.master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = 0.004; comp.release.value = 0.2;
      this.master.connect(comp); comp.connect(ctx.destination);
      // a little air around the train (the same hall as the piano, mostly dry)
      this.dry = ctx.createGain(); this.dry.gain.value = 1; this.dry.connect(this.master);
      const conv = ctx.createConvolver(); conv.normalize = false; conv.buffer = makeHallIR(ctx, { duration: 1.6, seed: 5, lpHz: 3200 });
      this.wet = ctx.createGain(); this.wet.gain.value = 0.22; conv.connect(this.wet); this.wet.connect(this.master);
      this.bus = ctx.createGain(); this.bus.connect(this.dry); this.bus.connect(conv);
      if (!this.offline) { this.music = new FeltPianoPlayer(SCORE); this.music.unlock(ctx); }
    }
    return ctx;
  }
  setOn(on) {
    this.on = on; if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(on ? 0.9 : 0, t, 0.08);
    if (this.offline) return;
    this.paper.setMuted(!on);
    if (on) { this.music.setMuted(false); this.music.start(); } else this.music.stop();
  }
  get live() { return this.on && this.ctx && (this.offline || this.ctx.state === 'running'); }
  _noise(t, dur) { const src = this.ctx.createBufferSource(); src.buffer = this.noise; src.loop = true; src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05); return src; }
  _env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  /** One exhaust beat: a breathy "ch" through the stack, with a soft low thump under it. */
  chuff(level, speed, t = (this.at ?? this.ctx.currentTime) + 0.01) {
    const ctx = this.ctx, dec = Math.max(0.07, 0.2 - speed * 0.009);
    const n = this._noise(t, dec + 0.1), bp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.frequency.setValueAtTime(1150 + speed * 22, t); bp.frequency.exponentialRampToValueAtTime(620, t + dec); bp.Q.value = 0.8;
    lp.type = 'lowpass'; lp.frequency.value = 3600;
    this._env(g, t, 0.008, 0.5 * level, dec);
    n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(this.bus);
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.frequency.setValueAtTime(92, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.09);
    this._env(og, t, 0.005, 0.17 * level, 0.08); o.connect(og); og.connect(this.dry); o.start(t); o.stop(t + 0.16);
  }
  clack(level, t = (this.at ?? this.ctx.currentTime) + 0.01) {
    const ctx = this.ctx;
    for (const dt of [0, 0.075]) {
      const n = this._noise(t + dt, 0.05), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      bp.type = 'bandpass'; bp.frequency.value = dt ? 2300 : 1900; bp.Q.value = 4;
      this._env(g, t + dt, 0.002, level * (dt ? 0.75 : 1), 0.035);
      n.connect(bp); bp.connect(g); g.connect(this.bus);
    }
  }
  /** The whistle: 'toot' (short), 'double' (whoo-hoo), 'long' (a departure). */
  whistle(kind = 'double') {
    if (!this.live) return;
    const ctx = this.ctx, now = this.at ?? ctx.currentTime; if (now - this.lastWhistle < 2.5) return; this.lastWhistle = now;
    const notes = kind === 'toot' ? [[0, 0.32]] : kind === 'long' ? [[0, 0.26], [0.36, 1.05]] : [[0, 0.3], [0.4, 0.55]];
    const F = [392, 466.16, 587.33];   // G minor: a warm, slightly sad "whoo"
    for (const [at, dur] of notes) {
      const t = now + 0.03 + at, out = ctx.createGain();
      out.gain.setValueAtTime(0.0001, t); out.gain.linearRampToValueAtTime(0.16, t + 0.06); out.gain.setValueAtTime(0.16, t + dur); out.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.18);
      out.connect(this.bus);
      const vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5.2; vg.gain.value = 3; vib.connect(vg); vib.start(t); vib.stop(t + dur + 0.3);
      F.forEach((f, k) => {
        const o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        o.type = k === 1 ? 'triangle' : 'sawtooth';
        o.frequency.setValueAtTime(f * 0.9, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.11); vg.connect(o.frequency);
        lp.type = 'lowpass'; lp.frequency.value = f * 2.6; lp.Q.value = 2; g.gain.value = [0.5, 0.75, 0.38][k];
        o.connect(lp); lp.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.3);
        const n = this._noise(t, dur + 0.25), bp = ctx.createBiquadFilter(), ng = ctx.createGain();
        bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 14; ng.gain.value = 0.9;
        n.connect(bp); bp.connect(ng); ng.connect(out);
      });
      const ch = this._noise(t, 0.2), hp = ctx.createBiquadFilter(), cg = ctx.createGain();   // the chiff of steam at the start
      hp.type = 'highpass'; hp.frequency.value = 2500; this._env(cg, t, 0.01, 0.06, 0.16); ch.connect(hp); hp.connect(cg); cg.connect(this.bus);
    }
  }
  /** Drawing up: a long sigh of steam. */
  brake(level = 1) {
    if (!this.live) return;
    const ctx = this.ctx, t = (this.at ?? ctx.currentTime) + 0.02, n = this._noise(t, 1.4), hp = ctx.createBiquadFilter(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    hp.type = 'highpass'; hp.frequency.value = 1500; bp.type = 'bandpass'; bp.frequency.setValueAtTime(5200, t); bp.frequency.exponentialRampToValueAtTime(2600, t + 1.1); bp.Q.value = 0.6;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.11 * level, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
    n.connect(hp); hp.connect(bp); bp.connect(g); g.connect(this.bus);
  }
  /** A new chapter: the station's two-note chime. */
  chime() {
    if (!this.live) return;
    const t = (this.at ?? this.ctx.currentTime) + 0.03;
    scheduleWarmBell(this.ctx, this.bus, 76, t, { vel: 0.07, dur: 1.6 });
    scheduleWarmBell(this.ctx, this.bus, 72, t + 0.32, { vel: 0.07, dur: 2.2 });
  }
  /** A card rising, or her hop. */
  flap(size) { if (this.live && this.paper) this.paper.flap({ size, up: true }); }
  /** A pick or a tap: a little harp flourish. */
  sparkle() { if (this.live && this.music) this.music.chime([72, 74, 76, 79], { vel: 0.07, step: 0.06 }); }
  /** Every step: the chuffs and the rail joints follow the distance the train has run. */
  update(ds, speed) {
    if (!this.live) return;
    const v = Math.abs(speed);
    if (v > 0.25) {
      this.phase += Math.abs(ds) * 0.62 * Math.min(1, 15 / v);   // ~1.6 units of track per beat (at most ~9 a second)
      while (this.phase >= 1) {
        this.phase -= 1; this.beat = ((this.beat || 0) + 1) % 4;
        const lvl = Math.min(1, 0.32 + v / 9) * [1, 0.55, 0.8, 0.5][this.beat] * (v > 18 ? 0.6 : 1);
        this.chuff(lvl, v);
      }
      this.joint += Math.abs(ds);
      if (this.joint > 4.2) { this.joint = 0; if (v > 3) this.clack(Math.min(0.09, v / 160)); }
    } else this.phase = 0.85;   // the first beat comes soon after she starts
  }
}
