/**
 * Lightweight Web Audio API Flat-6 Boxer Engine Synthesizer
 * Produces a realistic harmonic idle rumble, RPM-scaled screaming flat-6 crescendo,
 * and subtle overrun exhaust pops on throttle lift-off. No external MP3 files required.
 */
class FlatSixAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private osc3: OscillatorNode | null = null;
  private enabled = false;
  private prevRpm = 1400;
  private lastPopAt = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public start(): void {
    if (this.enabled) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.11, this.ctx.currentTime + 0.35);

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(340, this.ctx.currentTime);
    this.filter.Q.setValueAtTime(2.4, this.ctx.currentTime);

    // 3 detuned harmonics evoke the distinctive boxer-6 firing pulse
    this.osc1 = this.ctx.createOscillator();
    this.osc1.type = 'sawtooth';
    this.osc1.frequency.setValueAtTime(42, this.ctx.currentTime);

    this.osc2 = this.ctx.createOscillator();
    this.osc2.type = 'triangle';
    this.osc2.frequency.setValueAtTime(84, this.ctx.currentTime);

    this.osc3 = this.ctx.createOscillator();
    this.osc3.type = 'sawtooth';
    this.osc3.frequency.setValueAtTime(126.5, this.ctx.currentTime);

    const g1 = this.ctx.createGain();
    const g2 = this.ctx.createGain();
    const g3 = this.ctx.createGain();
    g1.gain.value = 0.55;
    g2.gain.value = 0.45;
    g3.gain.value = 0.25;

    this.osc1.connect(g1).connect(this.filter);
    this.osc2.connect(g2).connect(this.filter);
    this.osc3.connect(g3).connect(this.filter);
    this.filter.connect(this.masterGain).connect(this.ctx.destination);

    this.osc1.start();
    this.osc2.start();
    this.osc3.start();
    this.enabled = true;
  }

  public update(rpm: number, isRevving: boolean, mode: 'normal' | 'sport' | 'track'): void {
    if (!this.enabled || !this.ctx || !this.osc1 || !this.osc2 || !this.osc3 || !this.filter || !this.masterGain) {
      this.prevRpm = rpm;
      return;
    }

    const now = this.ctx.currentTime;
    const baseHz = (rpm / 60) * 3; // 6-cyl = 3 firing events per rev
    const modeBoost = mode === 'track' ? 1.0 : mode === 'sport' ? 0.85 : 0.65;

    this.osc1.frequency.setTargetAtTime(baseHz * 0.5, now, 0.045);
    this.osc2.frequency.setTargetAtTime(baseHz, now, 0.045);
    this.osc3.frequency.setTargetAtTime(baseHz * 1.506, now, 0.045);

    const cutoff = 260 + (rpm / 9000) * 1950 * modeBoost + (isRevving ? 320 : 0);
    this.filter.frequency.setTargetAtTime(cutoff, now, 0.05);

    const vol = (0.055 + (rpm / 9000) * 0.13) * modeBoost;
    this.masterGain.gain.setTargetAtTime(vol, now, 0.06);

    // Subtle overrun exhaust crackle pops when dropping quickly in Sport / Track
    if (
      mode !== 'normal' &&
      !isRevving &&
      this.prevRpm - rpm > 110 &&
      rpm > 2400 &&
      performance.now() - this.lastPopAt > 180
    ) {
      this.triggerPop();
      this.lastPopAt = performance.now();
    }
    this.prevRpm = rpm;
  }

  private triggerPop(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.05);
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(520 + Math.random() * 380, now);
    bp.Q.setValueAtTime(1.5, now);

    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.18, now);
    pg.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    noise.connect(bp).connect(pg).connect(this.ctx.destination);
    noise.start(now);
  }

  public stop(): void {
    if (!this.enabled) return;
    try {
      this.osc1?.stop();
      this.osc2?.stop();
      this.osc3?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore already-stopped nodes
    }
    this.osc1 = null;
    this.osc2 = null;
    this.osc3 = null;
    this.filter = null;
    this.masterGain = null;
    this.ctx = null;
    this.enabled = false;
  }
}

export const flatSixAudio = new FlatSixAudioEngine();
